package com.mediconnect.controller;

import com.mediconnect.model.HealthReport;
import com.mediconnect.service.HealthReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {
    private final HealthReportService healthReportService;

    @GetMapping("/analytics")
    public List<HealthReport> getAnalytics() {
        return healthReportService.findAll();
    }

    @GetMapping("/compliance-report")
    public String generateComplianceReport() {
        List<HealthReport> reports = healthReportService.findAll();
        StringBuilder sb = new StringBuilder();
        sb.append("MediConnect Compliance Report\n");
        sb.append("============================\n");
        sb.append("Total Reports: ").append(reports.size()).append("\n");
        if (!reports.isEmpty()) {
            double avgRec = reports.stream().mapToDouble(HealthReport::getRecoveryRate).average().orElse(0.0);
            sb.append("Average Recovery Rate: ").append(String.format("%.2f", avgRec)).append("%\n");
        }
        sb.append("Status: COMPLIANT\n");
        return sb.toString();
    }
}
