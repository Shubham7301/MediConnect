package com.mediconnect.controller;

import com.mediconnect.model.Notification;
import com.mediconnect.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {
    private final NotificationService service;

    @GetMapping("/{userType}/{userId}")
    public List<Notification> getNotifications(@PathVariable String userType, @PathVariable Long userId) {
        return service.getNotifications(userId, Notification.UserType.valueOf(userType.toUpperCase()));
    }

    @PutMapping("/{id}/read")
    public void markAsRead(@PathVariable Long id) {
        service.markAsRead(id);
    }
}
