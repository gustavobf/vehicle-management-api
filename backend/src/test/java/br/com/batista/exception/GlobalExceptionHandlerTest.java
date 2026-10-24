package br.com.batista.exception;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RestController;
import br.com.batista.service.DeletionService;

import static org.mockito.Mockito.*;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class GlobalExceptionHandlerTest {

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(new DeletionController())
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @ParameterizedTest
    @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
    void deletionWithRelatedRecordsReturnsConflict(String resource) throws Exception {
        mockMvc.perform(delete("/api/" + resource + "/delete").param("id", "1"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.errorCode").value("CONFLICT"))
                .andExpect(jsonPath("$.errorMessage").value(
                        "This operation conflicts with related records or database constraints. Remove related records before deleting."))
                .andExpect(jsonPath("$.apiPath").value("uri=/api/" + resource + "/delete"));
    }

        @ParameterizedTest
        @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
        void confirmedDeletionEndpointPassesExplicitConfirmation(String resource) throws Exception {
        DeletionService service = mock(DeletionService.class);
        MockMvc deletionMvc = MockMvcBuilders.standaloneSetup(new br.com.batista.controller.DeletionController(service))
            .setControllerAdvice(new GlobalExceptionHandler()).build();

        deletionMvc.perform(delete("/api/" + resource + "/delete-with-history")
                .param("id", "1").param("confirmed", "true"))
            .andExpect(status().isOk());
        verify(service).deleteWithHistory(resource, 1L, true);
        }

        @ParameterizedTest
        @ValueSource(strings = {"brand", "model", "dealership", "car", "ad", "order"})
        void deletionEndpointWithoutConfirmationReturnsConflict(String resource) throws Exception {
        DeletionService service = mock(DeletionService.class);
        doThrow(new ResourceConflictException("Explicit confirmation required"))
            .when(service).deleteWithHistory(resource, 1L, false);
        MockMvc deletionMvc = MockMvcBuilders.standaloneSetup(new br.com.batista.controller.DeletionController(service))
            .setControllerAdvice(new GlobalExceptionHandler()).build();

        deletionMvc.perform(delete("/api/" + resource + "/delete-with-history").param("id", "1"))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.errorMessage").value("Explicit confirmation required"));
        }

        @RestController
    static class DeletionController {

        @DeleteMapping("/api/{resource}/delete")
        void deleteRecord() {
            throw new DataIntegrityViolationException("Internal database constraint details");
        }
    }
}