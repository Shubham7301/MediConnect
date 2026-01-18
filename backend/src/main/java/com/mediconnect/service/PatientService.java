package com.mediconnect.service;

import com.mediconnect.model.*;
// Import the repository classes explicitly since they are package-private in Repositories.java (Wait, I should make them public in separate files ideally, but for now I'll stick to simple. Actually, better practice is separate files. I will correct this in the next step by splitting them properly.)
import com.mediconnect.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class PatientService {
    private final PatientRepository repository;

    public List<Patient> findAll() {
        return repository.findAll();
    }

    public Optional<Patient> findById(Long id) {
        return repository.findById(id);
    }

    public Patient save(Patient patient) {
        return repository.save(patient);
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public Patient update(Long id, Patient updatedPatient) {
        return repository.findById(id).map(patient -> {
            patient.setName(updatedPatient.getName());
            patient.setContactInfo(updatedPatient.getContactInfo());
            patient.setInsuranceDetails(updatedPatient.getInsuranceDetails());
            patient.setHealthStatus(updatedPatient.getHealthStatus());
            return repository.save(patient);
        }).orElseThrow(() -> new RuntimeException("Patient not found with id " + id));
    }
}
