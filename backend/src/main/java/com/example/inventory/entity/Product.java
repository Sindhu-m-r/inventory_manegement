package com.example.inventory.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "products")
public class Product {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String name;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private ProductCategory category;

  @Column(nullable = false)
  private String brand;

  @Column(nullable = false, precision = 12, scale = 2)
  private BigDecimal price;

  @Column(nullable = false)
  private Integer quantity;

  @Column(name = "initial_quantity", nullable = false)
  private Integer initialQuantity;

  @Column(name = "created_at", nullable = false, updatable = false)
  private Instant createdAt;

  // PHONE
  private Integer storage; // GB
  private Integer ram; // GB (used by phone + laptop)
  @Column(name = "battery_capacity")
  private Integer batteryCapacity; // mAh
  @Column(name = "camera_mp")
  private Integer cameraMp;

  // LAPTOP
  private String processor;
  @Column(name = "screen_size")
  private Double screenSize; // inches

  // SPEAKER
  @Column(name = "power_output")
  private Integer powerOutput; // watts
  @Column(name = "bluetooth_version")
  private String bluetoothVersion;
  @Column(name = "battery_life")
  private Integer batteryLife; // hours

  @PrePersist
  void prePersist() {
    if (createdAt == null) createdAt = Instant.now();
    if (initialQuantity == null && quantity != null) initialQuantity = quantity;
  }
}

