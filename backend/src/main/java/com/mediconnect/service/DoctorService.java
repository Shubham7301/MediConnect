package com.mediconnect.service;

import com.mediconnect.model.Doctor;
import com.mediconnect.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class DoctorService {

    private final DoctorRepository repository;

    public List<Doctor> findAll() {
        return repository.findAll();
    }

    public Optional<Doctor> findById(Long id) {
        return repository.findById(id);
    }

    public Optional<Doctor> findByEmail(String email) {
        return repository.findByEmail(email);
    }

    public Doctor save(Doctor doctor) {
        return repository.save(doctor);
    }
}
