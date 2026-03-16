package com.example.inventory.dto;

import com.example.inventory.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public class UserDtos {
  public record UserResponse(
      Long id,
      String name,
      String username,
      String email,
      Role role,
      Instant createdAt
  ) {}

  public record CreateUserRequest(
      @NotBlank String name,
      @NotBlank @Size(min = 3, max = 50) String username,
      @NotBlank @Email String email,
      @NotBlank @Size(min = 6, max = 100) String password,
      @NotNull Role role
  ) {}

  public record UpdateUserRequest(
      @NotBlank String name,
      @NotBlank @Email String email,
      @NotNull Role role
  ) {}
}

