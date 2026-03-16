package com.example.inventory.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "inventory_audit")
public class InventoryAudit {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "product_id", nullable = false)
  private Product product;

  @Enumerated(EnumType.STRING)
  @Column(name = "action_type", nullable = false)
  private InventoryActionType actionType;

  @Column(name = "previous_quantity")
  private Integer previousQuantity;

  @Column(name = "new_quantity")
  private Integer newQuantity;

  @Column(name = "performed_by")
  private String performedBy;

  @Column(nullable = false, updatable = false)
  private Instant timestamp;

  @PrePersist
  void prePersist() {
    if (timestamp == null) timestamp = Instant.now();
  }
}

