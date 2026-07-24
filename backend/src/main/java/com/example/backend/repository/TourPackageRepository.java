package com.example.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.model.TourPackage;

public interface TourPackageRepository extends JpaRepository<TourPackage, Long> {
}