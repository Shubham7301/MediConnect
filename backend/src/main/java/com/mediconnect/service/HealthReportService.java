package com.mediconnect.service;

import com.mediconnect.model.HealthReport;
import com.mediconnect.repository.HealthReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class HealthReportService {
    private final HealthReportRepository repository;

    public List<HealthReport> findAll() {
        return repository.findAll();
    }

    public Optional<HealthReport> findById(Long id) {
        return repository.findById(id);
    }

    public HealthReport save(HealthReport report) {
        return repository.save(report);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
