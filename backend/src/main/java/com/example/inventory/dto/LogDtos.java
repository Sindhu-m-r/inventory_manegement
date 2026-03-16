package com.example.inventory.dto;

import com.example.inventory.entity.InventoryActionType;
import com.example.inventory.entity.UserActionType;

import java.time.Instant;

public class LogDtos {
  public record UserLogResponse(
      Long id,
      Long userId,
      String username,
      UserActionType actionType,
      String description,
      Instant timestamp
  ) {}

  public record InventoryAuditResponse(
      Long id,
      Long productId,
      String productName,
      InventoryActionType actionType,
      Integer previousQuantity,
      Integer newQuantity,
      String performedBy,
      Instant timestamp
  ) {}
}

