package com.example.inventory.util;

import com.example.inventory.entity.Product;

public class StockUtil {
  private StockUtil() {}

  public static boolean isLowStock(Product p) {
    if (p == null) return false;
    if (p.getInitialQuantity() == null || p.getInitialQuantity() <= 0) return false;
    if (p.getQuantity() == null) return false;
    double remaining = (double) p.getQuantity() / (double) p.getInitialQuantity();
    return remaining < 0.20d;
  }

  public static double remainingPercent(Product p) {
    if (p == null || p.getInitialQuantity() == null || p.getInitialQuantity() <= 0 || p.getQuantity() == null) return 0d;
    return 100d * ((double) p.getQuantity() / (double) p.getInitialQuantity());
  }
}

