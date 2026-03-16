package com.example.inventory.controller;

import com.example.inventory.dto.RequestDtos;
import com.example.inventory.service.RequestService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/requests")
public class RequestController {
  private final RequestService service;

  public RequestController(RequestService service) {
    this.service = service;
  }

  @PreAuthorize("hasRole('USER')")
  @PostMapping
  public ResponseEntity<RequestDtos.RequestResponse> create(@Valid @RequestBody RequestDtos.CreateRequest req, Authentication auth) {
    return ResponseEntity.ok(service.create(req, auth));
  }

  @GetMapping
  public ResponseEntity<List<RequestDtos.RequestResponse>> list(Authentication auth) {
    return ResponseEntity.ok(service.list(auth));
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PutMapping("/{id}/approve")
  public ResponseEntity<RequestDtos.RequestResponse> approve(@PathVariable Long id, Authentication auth) {
    return ResponseEntity.ok(service.approve(id, auth));
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PutMapping("/{id}/reject")
  public ResponseEntity<RequestDtos.RequestResponse> reject(@PathVariable Long id, Authentication auth) {
    return ResponseEntity.ok(service.reject(id, auth));
  }
}

