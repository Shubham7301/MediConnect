package com.mediconnect.service;

import com.mediconnect.model.HealthRecord;
import com.mediconnect.repository.HealthRecordRepository;
import com.mediconnect.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class HealthRecordService {
    private final HealthRecordRepository repository;
    private final AuditLogService auditLogService;
    private final PatientRepository patientRepository;

    public List<HealthRecord> findAll() {
        return repository.findAll();
    }

    public Optional<HealthRecord> findById(Long id) {
        return repository.findById(id);
    }

    public HealthRecord save(HealthRecord record, Long doctorId) {
        if (record.getPatient() != null && record.getPatient().getId() != null) {
            record.setPatient(patientRepository.findById(record.getPatient().getId()).orElse(null));
        }

        HealthRecord saved = repository.save(record);
        // Log the action
        auditLogService.log(saved.getId(), doctorId, "UPDATE",
                "Health record updated/created: " + saved.getDiagnosis());
        return saved;
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<HealthRecord> findByPatientId(Long patientId) {
        return repository.findByPatient_Id(patientId);
    }
}
