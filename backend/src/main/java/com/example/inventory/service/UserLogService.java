package com.example.inventory.service;

import com.example.inventory.entity.User;
import com.example.inventory.entity.UserActionType;
import com.example.inventory.entity.UserLog;
import com.example.inventory.repository.UserLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserLogService {
  private final UserLogRepository userLogRepository;

  public UserLogService(UserLogRepository userLogRepository) {
    this.userLogRepository = userLogRepository;
  }

  @Transactional
  public void log(User user, UserActionType type, String description) {
    if (user == null) return;
    UserLog log = UserLog.builder()
        .user(user)
        .actionType(type)
        .description(description == null ? "" : description)
        .build();
    userLogRepository.save(log);
  }
}

