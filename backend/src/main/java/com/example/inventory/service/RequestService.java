package com.example.inventory.service;

import com.example.inventory.dto.RequestDtos;
import com.example.inventory.entity.*;
import com.example.inventory.repository.ProductRepository;
import com.example.inventory.repository.ProductRequestRepository;
import com.example.inventory.repository.UserRepository;
import com.example.inventory.util.StockUtil;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class RequestService {
  private final ProductRequestRepository requestRepo;
  private final ProductRepository productRepo;
  private final UserRepository userRepo;
  private final InventoryAuditService auditService;
  private final UserLogService userLogService;
  private final MailService mailService;

  public RequestService(
      ProductRequestRepository requestRepo,
      ProductRepository productRepo,
      UserRepository userRepo,
      InventoryAuditService auditService,
      UserLogService userLogService,
      MailService mailService
  ) {
    this.requestRepo = requestRepo;
    this.productRepo = productRepo;
    this.userRepo = userRepo;
    this.auditService = auditService;
    this.userLogService = userLogService;
    this.mailService = mailService;
  }

  @Transactional
  public RequestDtos.RequestResponse create(RequestDtos.CreateRequest req, Authentication auth) {
    if (auth == null) throw new IllegalArgumentException("Not authenticated");
    User user = userRepo.findByUsername(auth.getName()).orElseThrow();
    Product product = productRepo.findById(req.productId()).orElseThrow(() -> new IllegalArgumentException("Product not found"));

    ProductRequest pr = ProductRequest.builder()
        .user(user)
        .product(product)
        .requestedQuantity(req.requestedQuantity())
        .status(RequestStatus.PENDING)
        .build();
    requestRepo.save(pr);

    userLogService.log(user, UserActionType.USER_REQUEST_PRODUCT,
        "Requested " + req.requestedQuantity() + " of product " + product.getName());

    return toResponse(pr);
  }

  @Transactional(readOnly = true)
  public List<RequestDtos.RequestResponse> list(Authentication auth) {
    if (auth == null) throw new IllegalArgumentException("Not authenticated");
    User u = userRepo.findByUsername(auth.getName()).orElseThrow();
    if (u.getRole() == Role.ADMIN) {
      return requestRepo.findAll().stream().map(this::toResponse).toList();
    }
    return requestRepo.findAllByUserId(u.getId()).stream().map(this::toResponse).toList();
  }

  @Transactional
  public RequestDtos.RequestResponse approve(Long requestId, Authentication auth) {
    if (auth == null) throw new IllegalArgumentException("Not authenticated");
    User admin = userRepo.findByUsername(auth.getName()).orElseThrow();
    if (admin.getRole() != Role.ADMIN) throw new IllegalArgumentException("Forbidden");

    ProductRequest pr = requestRepo.findById(requestId).orElseThrow(() -> new IllegalArgumentException("Request not found"));
    if (pr.getStatus() != RequestStatus.PENDING) throw new IllegalArgumentException("Request already processed");

    Product product = pr.getProduct();
    int prevQty = product.getQuantity() == null ? 0 : product.getQuantity();
    int newQty = prevQty - pr.getRequestedQuantity();
    if (newQty < 0) throw new IllegalArgumentException("Insufficient stock");

    product.setQuantity(newQty);
    productRepo.save(product);

    pr.setStatus(RequestStatus.APPROVED);
    requestRepo.save(pr);

    auditService.audit(product, InventoryActionType.REQUEST_APPROVED, prevQty, newQty, admin.getUsername());
    userLogService.log(admin, UserActionType.ADMIN_APPROVE_REQUEST, "Approved request " + pr.getId());

    // Low stock email alert (to all admins) if below 20%
    if (StockUtil.isLowStock(product)) {
      String subject = "LOW STOCK ALERT: " + product.getName();
      String body = "Product " + product.getName() + " is low on stock.\n"
          + "Quantity: " + product.getQuantity() + "\n"
          + "Initial quantity: " + product.getInitialQuantity() + "\n"
          + "Remaining: " + String.format("%.2f", StockUtil.remainingPercent(product)) + "%\n";

      userRepo.findAllByRole(Role.ADMIN).forEach(a -> mailService.send(a.getEmail(), subject, body));
    }

    return toResponse(pr);
  }

  @Transactional
  public RequestDtos.RequestResponse reject(Long requestId, Authentication auth) {
    if (auth == null) throw new IllegalArgumentException("Not authenticated");
    User admin = userRepo.findByUsername(auth.getName()).orElseThrow();
    if (admin.getRole() != Role.ADMIN) throw new IllegalArgumentException("Forbidden");

    ProductRequest pr = requestRepo.findById(requestId).orElseThrow(() -> new IllegalArgumentException("Request not found"));
    if (pr.getStatus() != RequestStatus.PENDING) throw new IllegalArgumentException("Request already processed");

    pr.setStatus(RequestStatus.REJECTED);
    requestRepo.save(pr);

    userLogService.log(admin, UserActionType.ADMIN_REJECT_REQUEST, "Rejected request " + pr.getId());
    return toResponse(pr);
  }

  private RequestDtos.RequestResponse toResponse(ProductRequest pr) {
    return new RequestDtos.RequestResponse(
        pr.getId(),
        pr.getUser().getId(),
        pr.getUser().getUsername(),
        pr.getProduct().getId(),
        pr.getProduct().getName(),
        pr.getRequestedQuantity(),
        pr.getStatus(),
        pr.getRequestDate()
    );
  }
}

