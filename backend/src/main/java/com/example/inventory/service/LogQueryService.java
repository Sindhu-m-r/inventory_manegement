package com.example.inventory.service;

import com.example.inventory.dto.LogDtos;
import com.example.inventory.repository.InventoryAuditRepository;
import com.example.inventory.repository.UserLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class LogQueryService {
  private final UserLogRepository userLogRepo;
  private final InventoryAuditRepository auditRepo;

  public LogQueryService(UserLogRepository userLogRepo, InventoryAuditRepository auditRepo) {
    this.userLogRepo = userLogRepo;
    this.auditRepo = auditRepo;
  }

  @Transactional(readOnly = true)
  public List<LogDtos.UserLogResponse> userLogs() {
    return userLogRepo.findAll().stream().map(l ->
        new LogDtos.UserLogResponse(
            l.getId(),
            l.getUser().getId(),
            l.getUser().getUsername(),
            l.getActionType(),
            l.getDescription(),
            l.getTimestamp()
        )
    ).toList();
  }

  @Transactional(readOnly = true)
  public List<LogDtos.InventoryAuditResponse> inventoryLogs() {
    return auditRepo.findAll().stream().map(a ->
        new LogDtos.InventoryAuditResponse(
            a.getId(),
            a.getProduct().getId(),
            a.getProduct().getName(),
            a.getActionType(),
            a.getPreviousQuantity(),
            a.getNewQuantity(),
            a.getPerformedBy(),
            a.getTimestamp()
        )
    ).toList();
  }
}

