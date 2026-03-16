package com.example.inventory.controller;

import com.example.inventory.dto.ProductDtos;
import com.example.inventory.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {
  private final ProductService service;

  public ProductController(ProductService service) {
    this.service = service;
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PostMapping
  public ResponseEntity<ProductDtos.ProductResponse> create(
      @Valid @RequestBody ProductDtos.ProductUpsertRequest req,
      Authentication auth
  ) {
    return ResponseEntity.ok(service.create(req, auth));
  }

  @GetMapping
  public ResponseEntity<List<ProductDtos.ProductResponse>> list() {
    return ResponseEntity.ok(service.list());
  }

  @GetMapping("/{id}")
  public ResponseEntity<ProductDtos.ProductResponse> get(@PathVariable Long id) {
    return ResponseEntity.ok(service.get(id));
  }

  @PreAuthorize("hasRole('ADMIN')")
  @PutMapping("/{id}")
  public ResponseEntity<ProductDtos.ProductResponse> update(
      @PathVariable Long id,
      @Valid @RequestBody ProductDtos.ProductUpsertRequest req,
      Authentication auth
  ) {
    return ResponseEntity.ok(service.update(id, req, auth));
  }

  @PreAuthorize("hasRole('ADMIN')")
  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
    service.delete(id, auth);
    return ResponseEntity.noContent().build();
  }

  @GetMapping("/search")
  public ResponseEntity<List<ProductDtos.ProductResponse>> search(
      @RequestParam(name = "q", required = false) String q,
      Authentication auth
  ) {
    return ResponseEntity.ok(service.search(q, auth));
  }
}

