package com.example.inventory.controller;

import com.example.inventory.dto.LogDtos;
import com.example.inventory.service.LogQueryService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/logs")
public class LogController {
  private final LogQueryService service;

  public LogController(LogQueryService service) {
    this.service = service;
  }

  @PreAuthorize("hasRole('ADMIN')")
  @GetMapping("/users")
  public ResponseEntity<List<LogDtos.UserLogResponse>> userLogs() {
    return ResponseEntity.ok(service.userLogs());
  }

  @PreAuthorize("hasRole('ADMIN')")
  @GetMapping("/inventory")
  public ResponseEntity<List<LogDtos.InventoryAuditResponse>> inventoryLogs() {
    return ResponseEntity.ok(service.inventoryLogs());
  }
}

