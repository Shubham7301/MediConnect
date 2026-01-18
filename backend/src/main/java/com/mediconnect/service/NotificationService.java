package com.mediconnect.service;

import com.mediconnect.model.Notification;
import com.mediconnect.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository repository;

    public List<Notification> getNotifications(Long userId, Notification.UserType userType) {
        return repository.findByUserIdAndUserTypeOrderByCreatedAtDesc(userId, userType);
    }

    public Notification save(Notification notification) {
        return repository.save(notification);
    }

    public void markAsRead(Long id) {
        repository.findById(id).ifPresent(n -> {
            n.setIsRead(true);
            repository.save(n);
        });
    }

    public void notify(Long userId, Notification.UserType userType, String message) {
        Notification notification = new Notification();
        notification.setUserId(userId);
        notification.setUserType(userType);
        notification.setMessage(message);
        repository.save(notification);
    }
}
