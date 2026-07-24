package com.example.backend.model;

import java.security.Timestamp;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data // Ini dari Lombok (otomatis buat getter/setter)
@Table(name = "tour_packages")
public class TourPackage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String package_name;
    private String destination;
    private int price;
    private String duration;
    private String description;
    private String image;

    private Timestamp creted_at;
}