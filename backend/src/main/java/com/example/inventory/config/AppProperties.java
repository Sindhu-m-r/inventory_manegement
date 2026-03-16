package com.example.inventory.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Configuration
public class AppProperties {
  private final List<String> corsAllowedOrigins;

  public AppProperties(@Value("${app.cors.allowed-origins:http://localhost:5173}") String originsCsv) {
    this.corsAllowedOrigins = Arrays.stream(originsCsv.split(","))
        .map(String::trim)
        .filter(s -> !s.isBlank())
        .collect(Collectors.toList());
  }

  public List<String> getCorsAllowedOrigins() {
    return corsAllowedOrigins;
  }
}

