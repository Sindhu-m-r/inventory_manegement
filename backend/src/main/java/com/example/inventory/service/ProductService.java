package com.example.inventory.service;

import com.example.inventory.dto.ProductDtos;
import com.example.inventory.entity.*;
import com.example.inventory.repository.ProductRepository;
import com.example.inventory.repository.UserRepository;
import com.example.inventory.util.StockUtil;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ProductService {
  private final ProductRepository productRepository;
  private final InventoryAuditService auditService;
  private final UserLogService userLogService;
  private final UserRepository userRepository;

  public ProductService(
      ProductRepository productRepository,
      InventoryAuditService auditService,
      UserLogService userLogService,
      UserRepository userRepository
  ) {
    this.productRepository = productRepository;
    this.auditService = auditService;
    this.userLogService = userLogService;
    this.userRepository = userRepository;
  }

  @Transactional
  public ProductDtos.ProductResponse create(ProductDtos.ProductUpsertRequest req, Authentication auth) {
    Product p = mapUpsertToEntity(new Product(), req);
    if (p.getInitialQuantity() == null) p.setInitialQuantity(p.getQuantity());
    Product saved = productRepository.save(p);

    auditService.audit(saved, InventoryActionType.ADD_PRODUCT, null, saved.getQuantity(), authName(auth));
    logAdmin(auth, UserActionType.ADMIN_ADD_PRODUCT, "Added product " + saved.getName());
    return toResponse(saved);
  }

  @Transactional(readOnly = true)
  public List<ProductDtos.ProductResponse> list() {
    return productRepository.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional(readOnly = true)
  public ProductDtos.ProductResponse get(Long id) {
    Product p = productRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
    return toResponse(p);
  }

  @Transactional
  public ProductDtos.ProductResponse update(Long id, ProductDtos.ProductUpsertRequest req, Authentication auth) {
    Product p = productRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
    Integer prevQty = p.getQuantity();
    mapUpsertToEntity(p, req);
    if (p.getInitialQuantity() == null) p.setInitialQuantity(p.getQuantity());
    Product saved = productRepository.save(p);

    auditService.audit(saved, InventoryActionType.UPDATE_PRODUCT, prevQty, saved.getQuantity(), authName(auth));
    logAdmin(auth, UserActionType.ADMIN_UPDATE_PRODUCT, "Updated product " + saved.getName());
    return toResponse(saved);
  }

  @Transactional
  public void delete(Long id, Authentication auth) {
    Product p = productRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Product not found"));
    Integer prevQty = p.getQuantity();
    productRepository.delete(p);

    auditService.audit(p, InventoryActionType.DELETE_PRODUCT, prevQty, null, authName(auth));
    logAdmin(auth, UserActionType.ADMIN_DELETE_PRODUCT, "Deleted product " + p.getName());
  }

  @Transactional(readOnly = true)
  public List<ProductDtos.ProductResponse> search(String q, Authentication auth) {
    String query = q == null ? "" : q.trim();
    if (!query.isBlank()) {
      logUser(auth, UserActionType.USER_SEARCH_PRODUCT, "Searched products: " + query);
    }
    return productRepository.search(query).stream().map(this::toResponse).toList();
  }

  private Product mapUpsertToEntity(Product p, ProductDtos.ProductUpsertRequest req) {
    p.setName(req.name());
    p.setCategory(req.category());
    p.setBrand(req.brand());
    p.setPrice(req.price());
    p.setQuantity(req.quantity());
    if (p.getInitialQuantity() == null) p.setInitialQuantity(req.quantity());

    p.setStorage(req.storage());
    p.setRam(req.ram());
    p.setBatteryCapacity(req.batteryCapacity());
    p.setCameraMp(req.cameraMp());
    p.setProcessor(req.processor());
    p.setScreenSize(req.screenSize());
    p.setPowerOutput(req.powerOutput());
    p.setBluetoothVersion(req.bluetoothVersion());
    p.setBatteryLife(req.batteryLife());
    return p;
  }

  private ProductDtos.ProductResponse toResponse(Product p) {
    return new ProductDtos.ProductResponse(
        p.getId(),
        p.getName(),
        p.getCategory(),
        p.getBrand(),
        p.getPrice(),
        p.getQuantity(),
        p.getInitialQuantity(),
        p.getCreatedAt(),
        p.getStorage(),
        p.getRam(),
        p.getBatteryCapacity(),
        p.getCameraMp(),
        p.getProcessor(),
        p.getScreenSize(),
        p.getPowerOutput(),
        p.getBluetoothVersion(),
        p.getBatteryLife(),
        StockUtil.isLowStock(p)
    );
  }

  private String authName(Authentication auth) {
    return auth == null ? "system" : auth.getName();
  }

  private void logAdmin(Authentication auth, UserActionType type, String desc) {
    if (auth == null) return;
    userRepository.findByUsername(auth.getName())
        .ifPresent(u -> userLogService.log(u, type, desc));
  }

  private void logUser(Authentication auth, UserActionType type, String desc) {
    if (auth == null) return;
    userRepository.findByUsername(auth.getName())
        .ifPresent(u -> userLogService.log(u, type, desc));
  }
}

