package com.mediconnect.controller;

import com.mediconnect.model.AuditLog;
import com.mediconnect.service.AuditLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
@RequiredArgsConstructor
public class AuditLogController {
    private final AuditLogService service;

    @GetMapping("/record/{recordId}")
    public List<AuditLog> getLogsByRecord(@PathVariable Long recordId) {
        return service.getLogsByRecordId(recordId);
    }
}
