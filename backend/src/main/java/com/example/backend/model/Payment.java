package com.example.backend.model;

import java.security.Timestamp;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data // Ini dari Lombok (otomatis buat getter/setter)
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "booking_id")
    private Booking booking;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    private String payment_date;
    private String payment_method;
    private String proof_of_payment;
    private String verification_status;
    private Timestamp created_at;
}