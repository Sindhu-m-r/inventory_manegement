package com.example.inventory.service;

import com.example.inventory.dto.UserDtos;
import com.example.inventory.entity.Role;
import com.example.inventory.entity.User;
import com.example.inventory.entity.UserActionType;
import com.example.inventory.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {
  private final UserRepository userRepo;
  private final PasswordEncoder encoder;
  private final UserLogService logService;

  public UserService(UserRepository userRepo, PasswordEncoder encoder, UserLogService logService) {
    this.userRepo = userRepo;
    this.encoder = encoder;
    this.logService = logService;
  }

  @Transactional(readOnly = true)
  public List<UserDtos.UserResponse> list() {
    return userRepo.findAll().stream().map(this::toResponse).toList();
  }

  @Transactional
  public UserDtos.UserResponse create(UserDtos.CreateUserRequest req, Authentication auth) {
    if (userRepo.existsByUsername(req.username())) throw new IllegalArgumentException("Username already exists");
    if (userRepo.existsByEmail(req.email())) throw new IllegalArgumentException("Email already exists");

    User u = User.builder()
        .name(req.name())
        .username(req.username())
        .email(req.email())
        .password(encoder.encode(req.password()))
        .role(req.role() == null ? Role.USER : req.role())
        .build();
    userRepo.save(u);
    logAdmin(auth, "Created user " + u.getUsername());
    return toResponse(u);
  }

  @Transactional
  public UserDtos.UserResponse update(Long id, UserDtos.UpdateUserRequest req, Authentication auth) {
    User u = userRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
    u.setName(req.name());
    u.setEmail(req.email());
    u.setRole(req.role());
    userRepo.save(u);
    logAdmin(auth, "Updated user " + u.getUsername());
    return toResponse(u);
  }

  @Transactional
  public void delete(Long id, Authentication auth) {
    User u = userRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
    userRepo.delete(u);
    logAdmin(auth, "Deleted user " + u.getUsername());
  }

  private UserDtos.UserResponse toResponse(User u) {
    return new UserDtos.UserResponse(u.getId(), u.getName(), u.getUsername(), u.getEmail(), u.getRole(), u.getCreatedAt());
  }

  private void logAdmin(Authentication auth, String desc) {
    if (auth == null) return;
    userRepo.findByUsername(auth.getName()).ifPresent(admin ->
        logService.log(admin, UserActionType.ADMIN_MANAGE_USER, desc)
    );
  }
}

