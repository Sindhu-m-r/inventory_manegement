package com.example.inventory.service;

import com.example.inventory.entity.InventoryActionType;
import com.example.inventory.entity.InventoryAudit;
import com.example.inventory.entity.Product;
import com.example.inventory.repository.InventoryAuditRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class InventoryAuditService {
  private final InventoryAuditRepository repo;

  public InventoryAuditService(InventoryAuditRepository repo) {
    this.repo = repo;
  }

  @Transactional
  public void audit(Product product, InventoryActionType action, Integer prevQty, Integer newQty, String performedBy) {
    InventoryAudit a = InventoryAudit.builder()
        .product(product)
        .actionType(action)
        .previousQuantity(prevQty)
        .newQuantity(newQty)
        .performedBy(performedBy)
        .build();
    repo.save(a);
  }
}

