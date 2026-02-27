package com.example.E_commerceBackend.repository;

import com.example.E_commerceBackend.entity.CartProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartRepository extends JpaRepository<CartProduct,Integer> {
    Optional<List<CartProduct>> findByUserDetails_Id(int userId);
    Optional<CartProduct> findByProductId(int id);
}
