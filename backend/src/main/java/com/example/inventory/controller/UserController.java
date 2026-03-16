package com.example.inventory.controller;

import com.example.inventory.dto.UserDtos;
import com.example.inventory.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@PreAuthorize("hasRole('ADMIN')")
public class UserController {
  private final UserService userService;

  public UserController(UserService userService) {
    this.userService = userService;
  }

  @GetMapping
  public ResponseEntity<List<UserDtos.UserResponse>> list() {
    return ResponseEntity.ok(userService.list());
  }

  @PostMapping
  public ResponseEntity<UserDtos.UserResponse> create(@Valid @RequestBody UserDtos.CreateUserRequest req, Authentication auth) {
    return ResponseEntity.ok(userService.create(req, auth));
  }

  @PutMapping("/{id}")
  public ResponseEntity<UserDtos.UserResponse> update(@PathVariable Long id, @Valid @RequestBody UserDtos.UpdateUserRequest req, Authentication auth) {
    return ResponseEntity.ok(userService.update(id, req, auth));
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
    userService.delete(id, auth);
    return ResponseEntity.noContent().build();
  }
}

