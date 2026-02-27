package com.example.E_commerceBackend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.ArrayList;
import java.util.List;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class UserDetails {

    @Id
    @SequenceGenerator(name = "userReg_seq",allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE  ,generator = "userReg_seq")
    private Integer id;
    @Column(unique = true)
    private String username;
    @JsonIgnore
    private String password;
    private String email;
    private String country;

}
