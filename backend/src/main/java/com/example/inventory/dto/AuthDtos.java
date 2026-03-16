package com.example.inventory.dto;

import com.example.inventory.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class AuthDtos {

  public record SignupRequest(
      @NotBlank String name,
      @NotBlank @Size(min = 3, max = 50) String username,
      @NotBlank @Email String email,
      @NotBlank @Size(min = 6, max = 100) String password,
      @NotNull Role role
  ) {}

  public record LoginRequest(
      @NotBlank String username,
      @NotBlank String password
  ) {}

  public record AuthResponse(
      String token,
      String username,
      Role role
  ) {}
}

