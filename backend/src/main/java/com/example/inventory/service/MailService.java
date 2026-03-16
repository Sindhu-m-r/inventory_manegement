package com.example.inventory.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {
  private static final Logger log = LoggerFactory.getLogger(MailService.class);

  private final JavaMailSender sender;
  private final String from;

  public MailService(JavaMailSender sender, @Value("${app.mail.from:noreply@inventory.local}") String from) {
    this.sender = sender;
    this.from = from;
  }

  public void send(String to, String subject, String body) {
    try {
      SimpleMailMessage msg = new SimpleMailMessage();
      msg.setFrom(from);
      msg.setTo(to);
      msg.setSubject(subject);
      msg.setText(body);
      sender.send(msg);
    } catch (Exception e) {
      // Don't break inventory operations if mail isn't configured
      log.warn("Email send failed to {}: {}", to, e.getMessage());
    }
  }
}

