package com.example.backend.controller;

import java.util.List;

import com.example.backend.model.Payment;
import com.example.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    @Autowired
    private PaymentRepository repository;

    @GetMapping
    public List<Payment> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payment> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Payment> create(@RequestBody Payment payment) {
        return ResponseEntity.ok(repository.save(payment));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Payment> update(@PathVariable Long id, @RequestBody Payment details) {
        Payment payment = repository.findById(id).orElseThrow();

        payment.setBooking(details.getBooking());
        payment.setUser(details.getUser());
        payment.setPayment_date(details.getPayment_date());
        payment.setPayment_method(details.getPayment_method());
        payment.setProof_of_payment(details.getProof_of_payment());
        payment.setVerification_status(details.getVerification_status());

        return ResponseEntity.ok(repository.save(payment));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.ok("Berhasil dihapus");
    }
}