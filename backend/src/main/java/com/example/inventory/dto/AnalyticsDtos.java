package com.example.inventory.dto;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

public class AnalyticsDtos {

  public record DashboardResponse(
      long totalProducts,
      long totalUsers,
      long pendingRequests,
      long lowStockProducts,

      Map<String, Long> inventoryCountByCategory,
      Map<String, Long> inventoryQuantityByCategory,

      List<LowStockItem> lowStockItems,
      List<RequestTrendPoint> requestTrendsLast7Days
  ) {}

  public record LowStockItem(
      Long productId,
      String name,
      String category,
      int quantity,
      int initialQuantity,
      double remainingPercent
  ) {}

  public record RequestTrendPoint(
      LocalDate date,
      long requests
  ) {}
}

