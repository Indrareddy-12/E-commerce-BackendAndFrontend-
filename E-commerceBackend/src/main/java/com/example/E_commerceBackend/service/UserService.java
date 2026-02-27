package com.example.E_commerceBackend.service;

import com.example.E_commerceBackend.dto.LoginVerfifyDto;
import com.example.E_commerceBackend.dto.UserRegisterDto;
import com.example.E_commerceBackend.entity.CartProduct;
import com.example.E_commerceBackend.entity.UserDetails;
import com.example.E_commerceBackend.repository.CartRepository;
import com.example.E_commerceBackend.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;
import java.util.Optional;


@Slf4j
@Service
@AllArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;

    public UserDetails createUser(UserRegisterDto dto){

        UserDetails userDetails=new UserDetails();
        userDetails.setUsername(dto.getUsername());
        userDetails.setPassword(dto.getPassword());
        userDetails.setEmail(dto.getEmail());
        userDetails.setCountry(dto.getCountry());
        log.info("user :{} registering ",dto.getUsername());
        return userRepository.save(userDetails);
    }

    public UserDetails getUserByUserNameAndPassword(LoginVerfifyDto dto){
        UserDetails user = userRepository.findByUsername(dto.getUsername()).
                orElseThrow(()->
                new RuntimeException("user not found with the name "+dto.getUsername()));

        return user;
    }
    public List<UserDetails> getAllUsers(){
        return userRepository.findAll();
    }
    public List<CartProduct> getCartProds(int userId){
        Optional<List<CartProduct>> byUserDetailsId = cartRepository.findByUserDetails_Id(userId);
        System.out.println(byUserDetailsId.get().stream().map(CartProduct::getCart_id).toList());
        return byUserDetailsId.get();

    }
}
