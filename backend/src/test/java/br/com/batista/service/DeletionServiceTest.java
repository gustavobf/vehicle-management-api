package br.com.batista.service;

import br.com.batista.exception.ResourceConflictException;
import br.com.batista.exception.ResourceNotFoundException;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.test.context.transaction.TestTransaction;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest(properties = {"spring.profiles.active=test", "spring.sql.init.mode=never",
        "spring.jpa.hibernate.ddl-auto=create-drop"}, showSql = false)
@Import(DeletionService.class)
class DeletionServiceTest {

    @Autowired
    private DeletionService deletionService;

    @Autowired
    private JdbcTemplate jdbc;

    @Autowired
    private EntityManager entityManager;

    @BeforeEach
    void setUp() {
        for (int recordId : new int[]{100, 200}) {
            jdbc.update("insert into brand (id, name) values (?, ?)", recordId, "Brand " + recordId);
            jdbc.update("insert into model (id, name) values (?, ?)", recordId, "Model " + recordId);
            jdbc.update("insert into dealership (id, name, cnpj) values (?, ?, ?)", recordId, "Dealer " + recordId, "CNPJ" + recordId);
            jdbc.update("insert into app_user (id, username, email, password, active) values (?, ?, ?, ?, true)",
                    recordId, "User" + recordId, recordId + "@example.com", "password");
            jdbc.update("insert into car (id, name, brand_id, model_id, dealership_id, door, power, manufacturing) values (?, ?, ?, ?, ?, 4, 100, 2024)",
                    recordId, "Car " + recordId, recordId, recordId, recordId);
            jdbc.update("insert into ad (id, car_id, user_id, price, active) values (?, ?, ?, 100, true)", recordId, recordId, recordId);
            jdbc.update("insert into app_order (id, ad_id, buyer_id) values (?, ?, ?)", recordId, recordId, recordId);
        }
        jdbc.update("insert into ad (id, car_id, user_id, price, active) values (101, 100, 100, 100, false)");
        jdbc.update("insert into app_order (id, ad_id, buyer_id) values (101, 101, 100)");
    }

    @ParameterizedTest
    @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
    void deletesOnlyConfirmedRecordAndItsDependents(String resource) {
        deletionService.deleteWithHistory(resource, 100L, true);
        entityManager.flush();

        assertEquals(0, count(resource, 100));
        assertEquals(0, count("order", 100));
        assertEquals(resource.equals("order") ? 1 : 0, count("ad", 100));
        boolean deletesCar = !resource.equals("order") && !resource.equals("ad");
        assertEquals(deletesCar ? 0 : 1, count("car", 100));
        assertEquals(deletesCar ? 0 : 1, count("ad", 101));
        assertEquals(deletesCar ? 0 : 1, count("order", 101));
        for (String entity : new String[]{"brand", "model", "dealership", "car", "ad", "order", "user"}) {
            assertEquals(1, count(entity, 200), "Unrelated " + entity + " must be preserved");
        }
        assertEquals(1, count("user", 100));
        for (String parent : new String[]{"brand", "model", "dealership"}) {
            assertEquals(parent.equals(resource) ? 0 : 1, count(parent, 100));
        }
    }

    @ParameterizedTest
    @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
    void rejectsUnconfirmedDeletionWithoutChangingRecords(String resource) {
        assertThrows(ResourceConflictException.class,
                () -> deletionService.deleteWithHistory(resource, 100L, false));
        assertEquals(1, count(resource, 100));
        assertEquals(1, count("order", 100));
        assertEquals(1, count("order", 101));
    }

    @ParameterizedTest
    @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
    void rejectsMissingRecord(String resource) {
        assertThrows(ResourceNotFoundException.class,
                () -> deletionService.deleteWithHistory(resource, 999L, true));
        assertEquals(1, count("order", 100));
    }

    @Test
    void restoresDependentRecordsIfFinalDeletionFails() {
        TestTransaction.flagForCommit();
        TestTransaction.end();
        jdbc.execute("create table deletion_guard (brand_id bigint references brand(id))");
        jdbc.update("insert into deletion_guard (brand_id) values (100)");
        try {
            assertThrows(DataIntegrityViolationException.class,
                    () -> deletionService.deleteWithHistory("brand", 100L, true));
            for (String resource : new String[]{"brand", "car", "ad", "order"}) {
                assertEquals(1, count(resource, 100), resource + " must be restored after rollback");
            }
            assertEquals(1, count("ad", 101));
            assertEquals(1, count("order", 101));
        } finally {
            jdbc.execute("drop table deletion_guard");
            for (String table : new String[]{"app_order", "ad", "car", "brand", "model", "dealership", "app_user"}) {
                jdbc.update("delete from " + table);
            }
        }
    }

    private int count(String resource, int id) {
        String table = switch (resource) {
            case "order" -> "app_order";
            case "user" -> "app_user";
            default -> resource;
        };
        return jdbc.queryForObject("select count(*) from " + table + " where id = ?", Integer.class, id);
    }
}