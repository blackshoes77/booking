package com.example.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data // Ini dari Lombok (otomatis buat getter/setter)
@Table(name = "tour_destinations")
public class TourDestination {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String imageUrl;
    private String location;
    private String category;
    private int price;

    private int numberOfDays;
    private int numberOfNights;
    private String status;
}