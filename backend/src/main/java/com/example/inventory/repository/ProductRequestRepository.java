package com.example.inventory.repository;

import com.example.inventory.entity.ProductRequest;
import com.example.inventory.entity.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface ProductRequestRepository extends JpaRepository<ProductRequest, Long> {
  List<ProductRequest> findAllByStatus(RequestStatus status);
  List<ProductRequest> findAllByUserId(Long userId);

  @Query("""
      select pr from ProductRequest pr
      where pr.requestDate >= :from
      """)
  List<ProductRequest> findAllFrom(@Param("from") Instant from);
}

