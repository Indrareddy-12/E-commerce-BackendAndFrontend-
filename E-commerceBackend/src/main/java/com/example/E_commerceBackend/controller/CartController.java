package com.example.E_commerceBackend.controller;

import com.example.E_commerceBackend.dto.CartProductRequestDto;
import com.example.E_commerceBackend.entity.CartProduct;
import com.example.E_commerceBackend.repository.CartRepository;
import com.example.E_commerceBackend.service.CartService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@AllArgsConstructor
@RequestMapping("/cart")
@CrossOrigin("*")
public class CartController {

    private final CartService cartService;
    private final CartRepository cartRepository;

    @PostMapping("/addToCart")
    public ResponseEntity<CartProduct> addProductToCart(@RequestBody CartProductRequestDto dto){
        log.info("adding {} product to DB.. ",dto.getTitle());
        return ResponseEntity.ok(cartService.addProductsToCart(dto));
    }
    @PostMapping("/deleteCartProduct/{userId}/{productId}")
    public ResponseEntity<String> deleteCartProductFromDB(@PathVariable int userId,@PathVariable int productId){
        log.info("Deleting product with id {} :",productId);
        return ResponseEntity.ok(cartService.deleteCartProductFromDB(userId,productId));
    }
    @GetMapping("/getAll")
    public ResponseEntity<List<CartProduct>> getAll(){
        return ResponseEntity.ok(cartRepository.findAll());
    }
}
