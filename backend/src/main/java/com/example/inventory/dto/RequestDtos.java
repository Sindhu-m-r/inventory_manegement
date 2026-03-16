package com.example.inventory.dto;

import com.example.inventory.entity.RequestStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;

public class RequestDtos {

  public record CreateRequest(
      @NotNull Long productId,
      @NotNull @Min(1) Integer requestedQuantity
  ) {}

  public record RequestResponse(
      Long id,
      Long userId,
      String username,
      Long productId,
      String productName,
      Integer requestedQuantity,
      RequestStatus status,
      Instant requestDate
  ) {}
}

