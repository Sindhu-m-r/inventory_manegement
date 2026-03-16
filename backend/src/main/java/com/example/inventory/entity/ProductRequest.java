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
@Table(name = "product_requests")
public class ProductRequest {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "product_id", nullable = false)
  private Product product;

  @Column(name = "requested_quantity", nullable = false)
  private Integer requestedQuantity;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private RequestStatus status;

  @Column(name = "request_date", nullable = false, updatable = false)
  private Instant requestDate;

  @PrePersist
  void prePersist() {
    if (status == null) status = RequestStatus.PENDING;
    if (requestDate == null) requestDate = Instant.now();
  }
}

