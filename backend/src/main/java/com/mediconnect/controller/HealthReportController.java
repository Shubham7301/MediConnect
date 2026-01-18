package com.mediconnect.controller;

import com.mediconnect.model.HealthReport;
import com.mediconnect.service.HealthReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class HealthReportController {
    private final HealthReportService service;

    @GetMapping
    public List<HealthReport> getAllReports() {
        return service.findAll();
    }

    @PostMapping
    public HealthReport createReport(@RequestBody HealthReport report) {
        return service.save(report);
    }
}
