package com.example.E_commerceBackend.repository;

import com.example.E_commerceBackend.entity.UserDetails;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserDetails,Integer> {
    Optional<UserDetails> findByUsername(String name);
}
