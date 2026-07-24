package com.example.backend.model;

import java.sql.Timestamp;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data // Ini dari Lombok (otomatis buat getter/setter)
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String password;
    private int phone_number;

    @Enumerated(EnumType.STRING)
    private Role role;
    
    public enum Role {
        ADMIN, CUSTOMER, FINANCE
    }

    private Timestamp created_at;
}