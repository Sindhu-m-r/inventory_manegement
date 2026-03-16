package com.example.inventory.dto;

import com.example.inventory.entity.ProductCategory;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.Instant;

public class ProductDtos {

  public record ProductUpsertRequest(
      @NotBlank String name,
      @NotNull ProductCategory category,
      @NotBlank String brand,
      @NotNull BigDecimal price,
      @NotNull @Min(0) Integer quantity,

      // category-specific
      Integer storage,
      Integer ram,
      Integer batteryCapacity,
      Integer cameraMp,
      String processor,
      Double screenSize,
      Integer powerOutput,
      String bluetoothVersion,
      Integer batteryLife
  ) {}

  public record ProductResponse(
      Long id,
      String name,
      ProductCategory category,
      String brand,
      BigDecimal price,
      Integer quantity,
      Integer initialQuantity,
      Instant createdAt,

      Integer storage,
      Integer ram,
      Integer batteryCapacity,
      Integer cameraMp,
      String processor,
      Double screenSize,
      Integer powerOutput,
      String bluetoothVersion,
      Integer batteryLife,

      boolean lowStock
  ) {}
}

