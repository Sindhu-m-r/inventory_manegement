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
@Table(name = "user_logs")
public class UserLog {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Enumerated(EnumType.STRING)
  @Column(name = "action_type", nullable = false)
  private UserActionType actionType;

  @Column(nullable = false, length = 1000)
  private String description;

  @Column(nullable = false, updatable = false)
  private Instant timestamp;

  @PrePersist
  void prePersist() {
    if (timestamp == null) timestamp = Instant.now();
  }
}

