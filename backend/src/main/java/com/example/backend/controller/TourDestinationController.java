package com.example.backend.controller;

import java.util.List;

import com.example.backend.model.TourDestination;
import com.example.backend.repository.TourDestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.*;


@RestController
@RequestMapping("/api/packages")
@CrossOrigin(origins = "*")
public class TourDestinationController {

    @Autowired
    private TourDestinationRepository repository;

    @GetMapping
    public List<TourDestination> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TourDestination> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<TourDestination> create(
            @RequestParam("file") MultipartFile file,
            @RequestParam("name") String name,
            @RequestParam("location") String location,
            @RequestParam("category") String category,
            @RequestParam("price") int price,
            @RequestParam("numberOfDays") int days,
            @RequestParam("numberOfNights") int nights,
            @RequestParam("status") String status) throws Exception {

        // 1. Simpan gambar ke folder ./uploads
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path uploadPath = Paths.get("./uploads");
        if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);
        Files.copy(file.getInputStream(), uploadPath.resolve(fileName));

        // 2. Simpan ke DB
        TourDestination pkg = new TourDestination();
        pkg.setName(name);
        pkg.setLocation(location);
        pkg.setCategory(category);
        pkg.setPrice(price);
        pkg.setNumberOfDays(days);
        pkg.setNumberOfNights(nights);
        pkg.setStatus(status);
        pkg.setImageUrl("/uploads/" + fileName);

        return ResponseEntity.ok(repository.save(pkg));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Berhasil dihapus");
    }

    @PostMapping("/{id}/upload")
    public ResponseEntity<String> uploadImage(@PathVariable Long id, @RequestParam("file") MultipartFile file) throws Exception {
        TourDestination pkg = repository.findById(id).orElseThrow();

        // 1. Hapus file lama jika ada
        if (pkg.getImageUrl() != null) {
            String oldFilePath = pkg.getImageUrl().substring(1); 
            Files.deleteIfExists(Paths.get(oldFilePath));
        }

        // 2. Simpan file baru
        String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
        Path uploadPath = Paths.get("./uploads");
        if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);
        Files.copy(
            file.getInputStream(),
            uploadPath.resolve(fileName),
            StandardCopyOption.REPLACE_EXISTING
        );

        // 3. Update database
        pkg.setImageUrl("/uploads/" + fileName);
        repository.save(pkg);

        return ResponseEntity.ok("Gambar berhasil diupdate dan file lama dihapus");
    }

    @PutMapping("/{id}")
    public ResponseEntity<TourDestination> update(@PathVariable Long id, @RequestBody TourDestination details) {
        TourDestination pkg = repository.findById(id).orElseThrow();
        
        // Pastikan semua field di-update
        pkg.setName(details.getName());
        pkg.setLocation(details.getLocation());
        pkg.setCategory(details.getCategory());
        pkg.setPrice(details.getPrice());
        pkg.setNumberOfDays(details.getNumberOfDays()); // Sesuaikan dengan model
        pkg.setNumberOfNights(details.getNumberOfNights()); // Sesuaikan dengan model
        pkg.setStatus(details.getStatus());
        
        return ResponseEntity.ok(repository.save(pkg));
    }
}