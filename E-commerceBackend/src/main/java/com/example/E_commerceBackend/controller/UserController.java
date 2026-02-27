package com.example.E_commerceBackend.controller;

import com.example.E_commerceBackend.dto.LoginVerfifyDto;
import com.example.E_commerceBackend.dto.UserRegisterDto;
import com.example.E_commerceBackend.entity.CartProduct;
import com.example.E_commerceBackend.entity.UserDetails;
import com.example.E_commerceBackend.service.UserService;
import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.catalina.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@AllArgsConstructor
@RequestMapping("/user")
@CrossOrigin("*")

public class UserController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserDetails> createUser(@RequestBody UserRegisterDto dto){
        log.info("hit controller.......");
        return ResponseEntity.ok(userService.createUser(dto));
    }
    @PostMapping("/verifyLogin")
    public ResponseEntity<UserDetails> getUserByUsernameAndPassword(@RequestBody LoginVerfifyDto dto){
        return ResponseEntity.ok(userService.getUserByUserNameAndPassword(dto));
    }
    @PostMapping("/getCart/{userId}")
    public ResponseEntity<List<CartProduct>> getCartProds(@PathVariable  int userId){
        return ResponseEntity.ok(userService.getCartProds(userId));
    }

}
