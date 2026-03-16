package com.example.inventory.repository;

import com.example.inventory.entity.InventoryAudit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InventoryAuditRepository extends JpaRepository<InventoryAudit, Long> {
  List<InventoryAudit> findAllByProductIdOrderByTimestampDesc(Long productId);
}

