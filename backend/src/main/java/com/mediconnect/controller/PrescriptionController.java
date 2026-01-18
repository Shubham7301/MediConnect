package com.mediconnect.controller;

import com.mediconnect.model.Prescription;
import com.mediconnect.service.PrescriptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prescriptions")
@RequiredArgsConstructor
public class PrescriptionController {
    private final PrescriptionService service;

    @GetMapping
    public List<Prescription> getAllPrescriptions() {
        return service.findAll();
    }

    @PostMapping
    public Prescription createPrescription(@RequestBody Prescription prescription) {
        return service.save(prescription);
    }

    @GetMapping("/patient/{patientId}")
    public List<Prescription> getPrescriptionsByPatient(@PathVariable Long patientId) {
        return service.findByPatientId(patientId);
    }

    @PatchMapping("/{id}/adherence")
    public Prescription updateAdherence(@PathVariable Long id, @RequestParam String status) {
        Prescription p = service.findById(id).orElseThrow(() -> new RuntimeException("Prescription not found"));
        p.setAdherenceStatus(status);
        return service.save(p);
    }
}
