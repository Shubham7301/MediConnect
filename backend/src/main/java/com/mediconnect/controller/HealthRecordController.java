package com.mediconnect.controller;

import com.mediconnect.model.Doctor;
import com.mediconnect.model.HealthRecord;
import com.mediconnect.service.DoctorService;
import com.mediconnect.service.HealthRecordService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/health-records")
@RequiredArgsConstructor
public class HealthRecordController {
    private final HealthRecordService service;
    private final DoctorService doctorService;

    @GetMapping
    public List<HealthRecord> getAllRecords() {
        return service.findAll();
    }

    @PostMapping
    public HealthRecord createRecord(@RequestBody HealthRecord record, java.security.Principal principal) {
        String email = principal.getName();
        Doctor doctor = doctorService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
        return service.save(record, doctor.getId());
    }

    @GetMapping("/patient/{patientId}")
    public List<HealthRecord> getRecordsByPatient(@PathVariable Long patientId) {
        return service.findByPatientId(patientId);
    }
}
