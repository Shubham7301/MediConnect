package com.mediconnect.service;

import com.mediconnect.model.AuditLog;
import com.mediconnect.repository.AuditLogRepository;
import com.mediconnect.repository.HealthRecordRepository;
import com.mediconnect.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AuditLogService {
    private final AuditLogRepository repository;
    private final HealthRecordRepository healthRecordRepository;
    private final DoctorRepository doctorRepository;

    public List<AuditLog> getLogsByRecordId(Long recordId) {
        return repository.findByHealthRecord_IdOrderByActionDateDesc(recordId);
    }

    public void log(Long recordId, Long doctorId, String action, String details) {
        AuditLog log = new AuditLog();
        log.setHealthRecord(healthRecordRepository.findById(recordId).orElse(null));
        log.setDoctor(doctorRepository.findById(doctorId).orElse(null));
        log.setAction(action);
        log.setDetails(details);
        repository.save(log);
    }
}
