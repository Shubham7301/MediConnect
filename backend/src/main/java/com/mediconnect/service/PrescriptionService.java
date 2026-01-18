package com.mediconnect.service;

import com.mediconnect.model.Prescription;
import com.mediconnect.repository.PrescriptionRepository;
import com.mediconnect.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PrescriptionService {
    private final PrescriptionRepository repository;
    private final PatientRepository patientRepository;

    public List<Prescription> findAll() {
        return repository.findAll();
    }

    public Optional<Prescription> findById(Long id) {
        return repository.findById(id);
    }

    public Prescription save(Prescription prescription) {
        if (prescription.getPatient() != null && prescription.getPatient().getId() != null) {
            prescription.setPatient(patientRepository.findById(prescription.getPatient().getId()).orElse(null));
        }
        return repository.save(prescription);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<Prescription> findByPatientId(Long patientId) {
        return repository.findByPatient_Id(patientId);
    }
}
