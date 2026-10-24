package br.com.batista.repository;

import br.com.batista.entity.*;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.*;

import java.util.*;

@Repository
public interface AdRepository extends JpaRepository<Ad, Long> {
    Page<Ad> findAllByActiveTrue (Pageable pageable);

    boolean existsByCarIn (Collection<Car> cars);

    List<Ad> findAllByCarIn (Collection<Car> cars);
}
