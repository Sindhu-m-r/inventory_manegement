package com.example.inventory.service;

import com.example.inventory.dto.AnalyticsDtos;
import com.example.inventory.entity.Product;
import com.example.inventory.entity.RequestStatus;
import com.example.inventory.repository.ProductRepository;
import com.example.inventory.repository.ProductRequestRepository;
import com.example.inventory.repository.UserRepository;
import com.example.inventory.util.StockUtil;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.*;

@Service
public class AnalyticsService {
  private final ProductRepository productRepo;
  private final ProductRequestRepository requestRepo;
  private final UserRepository userRepo;

  public AnalyticsService(ProductRepository productRepo, ProductRequestRepository requestRepo, UserRepository userRepo) {
    this.productRepo = productRepo;
    this.requestRepo = requestRepo;
    this.userRepo = userRepo;
  }

  @Transactional(readOnly = true)
  public AnalyticsDtos.DashboardResponse dashboard() {
    List<Product> products = productRepo.findAll();
    long totalProducts = products.size();
    long totalUsers = userRepo.count();
    long pendingRequests = requestRepo.findAllByStatus(RequestStatus.PENDING).size();

    List<Product> lowStock = products.stream().filter(StockUtil::isLowStock).toList();

    Map<String, Long> countByCat = new LinkedHashMap<>();
    Map<String, Long> qtyByCat = new LinkedHashMap<>();
    for (Product p : products) {
      String k = p.getCategory().name();
      countByCat.put(k, countByCat.getOrDefault(k, 0L) + 1);
      qtyByCat.put(k, qtyByCat.getOrDefault(k, 0L) + (p.getQuantity() == null ? 0 : p.getQuantity()));
    }

    List<AnalyticsDtos.LowStockItem> lowStockItems = lowStock.stream().map(p ->
        new AnalyticsDtos.LowStockItem(
            p.getId(),
            p.getName(),
            p.getCategory().name(),
            p.getQuantity() == null ? 0 : p.getQuantity(),
            p.getInitialQuantity() == null ? 0 : p.getInitialQuantity(),
            StockUtil.remainingPercent(p)
        )
    ).toList();

    // Request trend last 7 days (count requests per day)
    LocalDate today = LocalDate.now();
    LocalDate start = today.minusDays(6);
    Instant from = start.atStartOfDay(ZoneId.systemDefault()).toInstant();

    Map<LocalDate, Long> perDay = new LinkedHashMap<>();
    for (int i = 0; i < 7; i++) {
      perDay.put(start.plusDays(i), 0L);
    }

    requestRepo.findAllFrom(from).forEach(r -> {
      LocalDate d = r.getRequestDate().atZone(ZoneId.systemDefault()).toLocalDate();
      if (perDay.containsKey(d)) {
        perDay.put(d, perDay.get(d) + 1);
      }
    });

    List<AnalyticsDtos.RequestTrendPoint> trend = perDay.entrySet().stream()
        .map(e -> new AnalyticsDtos.RequestTrendPoint(e.getKey(), e.getValue()))
        .toList();

    return new AnalyticsDtos.DashboardResponse(
        totalProducts,
        totalUsers,
        pendingRequests,
        lowStock.size(),
        countByCat,
        qtyByCat,
        lowStockItems,
        trend
    );
  }
}

