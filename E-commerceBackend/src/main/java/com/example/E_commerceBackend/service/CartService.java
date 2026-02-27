package com.example.E_commerceBackend.service;

import com.example.E_commerceBackend.dto.CartProductRequestDto;
import com.example.E_commerceBackend.entity.CartProduct;
import com.example.E_commerceBackend.entity.UserDetails;
import com.example.E_commerceBackend.repository.CartRepository;
import com.example.E_commerceBackend.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Stream;


@Slf4j
@Service
@AllArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final UserRepository userRepository;

    public CartProduct addProductsToCart(CartProductRequestDto dto) {

        System.out.println("incoming Dto:" + dto);
        UserDetails user = userRepository.findById(dto.getUserId()).
                orElseThrow(() -> new
                        RuntimeException("user not found with id:" + dto.getUserId()));
        CartProduct cartProduct = new CartProduct();
        cartProduct.setImage(dto.getImage());
        cartProduct.setTitle(dto.getTitle());
        cartProduct.setCategory(dto.getCategory());
        cartProduct.setPrice(dto.getPrice());
        cartProduct.setQuantity(dto.getQuantity());
        cartProduct.setProductId(dto.getProductId());
        cartProduct.setUserDetails(user);

        cartRepository.save(cartProduct);

        return cartProduct;
    }

    public String deleteCartProductFromDB(int userId, int productId) {
        List<CartProduct> cartProducts = cartRepository.findByUserDetails_Id(userId)
                .orElseThrow(() -> new RuntimeException("user not found with the id: " + userId));

        CartProduct productToDelete = cartProducts.stream()
                .filter((prod) -> prod.getProductId() == productId)
                .findFirst().orElseThrow(() -> new RuntimeException("selected product not Found for this user"));

        int productIdToDelete = productToDelete.getProductId();

        cartRepository.deleteById(productIdToDelete);
        return "deleted Product" + productToDelete.getTitle() + " with id :" + productIdToDelete;

    }

}
