package com.example.backend.controller;

import java.util.List;

import com.example.backend.model.TourPackage;
import com.example.backend.repository.TourPackageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tour-packages")
@CrossOrigin(origins = "*")
public class TourPackageController {

    @Autowired
    private TourPackageRepository repository;

    @GetMapping
    public List<TourPackage> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TourPackage> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<TourPackage> create(@RequestBody TourPackage tourPackage) {
        return ResponseEntity.ok(repository.save(tourPackage));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TourPackage> update(@PathVariable Long id, @RequestBody TourPackage details) {
        TourPackage tourPackage = repository.findById(id).orElseThrow();

        tourPackage.setPackage_name(details.getPackage_name());
        tourPackage.setDestination(details.getDestination());
        tourPackage.setPrice(details.getPrice());
        tourPackage.setDuration(details.getDuration());
        tourPackage.setDescription(details.getDescription());
        tourPackage.setImage(details.getImage());

        return ResponseEntity.ok(repository.save(tourPackage));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Berhasil dihapus");
    }
}