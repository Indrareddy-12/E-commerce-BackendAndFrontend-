package com.example.E_commerceBackend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class CartProduct {
    @Id
    @SequenceGenerator(name = "cart_ids",allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE ,generator = "cart_ids")
    private Integer cart_id;
    private int productId;
    private String title;
    private String image;
    private String category;
    private double price;
    private int quantity;
    @ManyToOne
    @JoinColumn(name = "user_id")
    private UserDetails userDetails;

}
