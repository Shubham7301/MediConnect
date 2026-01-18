package com.mediconnect.controller;

import com.mediconnect.dto.AuthRequest;
import com.mediconnect.dto.AuthResponse;
import com.mediconnect.model.Patient;
import com.mediconnect.model.Doctor;
import com.mediconnect.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public AuthResponse login(@RequestBody AuthRequest request) {
        return authService.login(request);
    }

    @PostMapping("/register/patient")
    public Patient registerPatient(@RequestBody Patient patient) {
        return authService.registerPatient(patient);
    }

    @PostMapping("/register/doctor")
    public Doctor registerDoctor(@RequestBody Doctor doctor) {
        return authService.registerDoctor(doctor);
    }
}
