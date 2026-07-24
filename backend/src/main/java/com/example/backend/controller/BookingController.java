package com.example.backend.controller;

import java.util.List;

import com.example.backend.model.Booking;
import com.example.backend.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingRepository repository;

    @GetMapping
    public List<Booking> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Booking> create(@RequestBody Booking booking) {
        return ResponseEntity.ok(repository.save(booking));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Booking> update(@PathVariable Long id, @RequestBody Booking details) {
        Booking booking = repository.findById(id).orElseThrow();

        booking.setCustomerName(details.getCustomerName());
        booking.setCustomerEmail(details.getCustomerEmail());
        booking.setCustomerPhone(details.getCustomerPhone());
        booking.setTourDestination(details.getTourDestination());
        booking.setBooking_date(details.getBooking_date());
        booking.setTotal_person(details.getTotal_person());
        booking.setTotal_price(details.getTotal_price());
        booking.setStatus(details.getStatus());

        return ResponseEntity.ok(repository.save(booking));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Berhasil dihapus");
    }
}