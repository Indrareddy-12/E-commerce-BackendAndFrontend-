package com.example.E_commerceBackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class CartProductRequestDto {
    private int userId;
    private int productId;
    private String title;
    private String category;
    private double price;
    private int quantity;
    private String image;
}
