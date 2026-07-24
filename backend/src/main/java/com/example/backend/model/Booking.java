package com.example.backend.model;

import java.sql.Timestamp;
import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Data pelanggan
    private String customerName;

    private String customerEmail;

    private String customerPhone;

    // Paket wisata yang dipesan
    @ManyToOne
    @JoinColumn(name = "tour_destination_id")
    private TourDestination tourDestination;

    private LocalDate booking_date;

    private int total_person;

    private Integer total_price;

    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    public enum BookingStatus {
        PENDING,
        PAID,
        CANCELLED
    }

    private Timestamp created_at;
}