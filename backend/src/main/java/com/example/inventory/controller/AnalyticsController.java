package com.example.inventory.controller;

import com.example.inventory.dto.AnalyticsDtos;
import com.example.inventory.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/analytics")
public class AnalyticsController {
  private final AnalyticsService service;

  public AnalyticsController(AnalyticsService service) {
    this.service = service;
  }

  @GetMapping("/dashboard")
  public ResponseEntity<AnalyticsDtos.DashboardResponse> dashboard() {
    return ResponseEntity.ok(service.dashboard());
  }
}

