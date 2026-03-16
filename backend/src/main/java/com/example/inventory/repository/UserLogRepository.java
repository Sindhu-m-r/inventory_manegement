package com.example.inventory.repository;

import com.example.inventory.entity.UserLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserLogRepository extends JpaRepository<UserLog, Long> {
  List<UserLog> findAllByUserIdOrderByTimestampDesc(Long userId);
}

