package com.example.inventory.service;

import com.example.inventory.dto.AuthDtos;
import com.example.inventory.entity.Role;
import com.example.inventory.entity.User;
import com.example.inventory.entity.UserActionType;
import com.example.inventory.repository.UserRepository;
import com.example.inventory.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

  private final UserRepository userRepository;
  private final PasswordEncoder encoder;
  private final AuthenticationManager authManager;
  private final JwtService jwtService;
  private final UserLogService userLogService;

  public AuthService(
      UserRepository userRepository,
      PasswordEncoder encoder,
      AuthenticationManager authManager,
      JwtService jwtService,
      UserLogService userLogService
  ) {
    this.userRepository = userRepository;
    this.encoder = encoder;
    this.authManager = authManager;
    this.jwtService = jwtService;
    this.userLogService = userLogService;
  }

  @Transactional
  public AuthDtos.AuthResponse signup(AuthDtos.SignupRequest req) {
    if (userRepository.existsByUsername(req.username())) {
      throw new IllegalArgumentException("Username already exists");
    }
    if (userRepository.existsByEmail(req.email())) {
      throw new IllegalArgumentException("Email already exists");
    }
    Role role = req.role() == null ? Role.USER : req.role();

    User user = User.builder()
        .name(req.name())
        .username(req.username())
        .email(req.email())
        .password(encoder.encode(req.password()))
        .role(role)
        .build();
    userRepository.save(user);
    userLogService.log(user, UserActionType.USER_SIGNUP, "User signed up");

    // Auto-login after signup for smoother UX
    Authentication auth = authManager.authenticate(
        new UsernamePasswordAuthenticationToken(req.username(), req.password())
    );
    String token = jwtService.generateToken((org.springframework.security.core.userdetails.UserDetails) auth.getPrincipal());
    return new AuthDtos.AuthResponse(token, user.getUsername(), user.getRole());
  }

  @Transactional
  public AuthDtos.AuthResponse login(AuthDtos.LoginRequest req) {
    Authentication auth = authManager.authenticate(
        new UsernamePasswordAuthenticationToken(req.username(), req.password())
    );
    String token = jwtService.generateToken((org.springframework.security.core.userdetails.UserDetails) auth.getPrincipal());

    User user = userRepository.findByUsername(req.username()).orElseThrow();
    userLogService.log(user, UserActionType.USER_LOGIN, "User logged in");
    return new AuthDtos.AuthResponse(token, user.getUsername(), user.getRole());
  }
}

