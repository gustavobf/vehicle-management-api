package br.com.batista.service;

import br.com.batista.entity.*;
import br.com.batista.exception.*;
import br.com.batista.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DeletionService {

    private final BrandRepository brandRepository;
    private final ModelRepository modelRepository;
    private final DealershipRepository dealershipRepository;
    private final CarRepository carRepository;
    private final AdRepository adRepository;
    private final OrderRepository orderRepository;

    @Transactional
    public void deleteWithHistory(String resource, Long id, boolean confirmed) {
        if (!confirmed) {
            throw new ResourceConflictException("Confirm permanent deletion of this record, its related records and order history.");
        }

        switch (resource) {
            case "brand" -> {
                Brand brand = brandRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                deleteCars(carRepository.findByBrand(brand));
                brandRepository.delete(brand);
            }
            case "model" -> {
                Model model = modelRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                deleteCars(carRepository.findByModel(model));
                modelRepository.delete(model);
            }
            case "dealership" -> {
                Dealership dealership = dealershipRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                deleteCars(carRepository.findByDealership(dealership));
                dealershipRepository.delete(dealership);
            }
            case "car" -> {
                Car car = carRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                deleteCars(List.of(car));
            }
            case "ad" -> {
                Ad ad = adRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                deleteAds(List.of(ad));
            }
            case "order" -> {
                Order order = orderRepository.findById(id)
                        .orElseThrow(() -> notFound(resource, id));
                orderRepository.delete(order);
            }
            default -> throw new ResourceNotFoundException("Resource", resource, "name");
        }
    }

    private void deleteCars(List<Car> cars) {
        if (cars.isEmpty()) return;
        deleteAds(adRepository.findAllByCarIn(cars));
        carRepository.deleteAll(cars);
        carRepository.flush();
    }

    private void deleteAds(List<Ad> ads) {
        if (ads.isEmpty()) return;
        orderRepository.deleteAllByAdIn(ads);
        orderRepository.flush();
        adRepository.deleteAll(ads);
        adRepository.flush();
    }

    private ResourceNotFoundException notFound(String resource, Long id) {
        return new ResourceNotFoundException(resource, String.valueOf(id), "id");
    }
}