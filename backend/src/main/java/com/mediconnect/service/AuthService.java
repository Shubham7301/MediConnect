package com.mediconnect.service;

import com.mediconnect.config.JwtUtils;
import com.mediconnect.dto.AuthRequest;
import com.mediconnect.dto.AuthResponse;
import com.mediconnect.model.Patient;
import com.mediconnect.model.Doctor;
import com.mediconnect.repository.PatientRepository;
import com.mediconnect.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthResponse login(AuthRequest request) {
        // Try Patient first
        Optional<Patient> patient = patientRepository.findByEmail(request.getEmail());
        if (patient.isPresent() && passwordEncoder.matches(request.getPassword(), patient.get().getPasswordHash())) {
            String token = jwtUtils.generateToken(patient.get().getEmail());
            return new AuthResponse(token, "PATIENT", patient.get().getId());
        }

        // Try Doctor
        Optional<Doctor> doctor = doctorRepository.findByEmail(request.getEmail());
        if (doctor.isPresent() && passwordEncoder.matches(request.getPassword(), doctor.get().getPasswordHash())) {
            String token = jwtUtils.generateToken(doctor.get().getEmail());
            return new AuthResponse(token, "DOCTOR", doctor.get().getId());
        }

        throw new RuntimeException("Invalid credentials");
    }

    public Patient registerPatient(Patient patient) {
        if (patientRepository.findByEmail(patient.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists: " + patient.getEmail());
        }
        patient.setPasswordHash(passwordEncoder.encode(patient.getPasswordHash()));
        return patientRepository.save(patient);
    }

    public Doctor registerDoctor(Doctor doctor) {
        if (doctorRepository.findByEmail(doctor.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists: " + doctor.getEmail());
        }
        doctor.setPasswordHash(passwordEncoder.encode(doctor.getPasswordHash()));
        return doctorRepository.save(doctor);
    }
}
