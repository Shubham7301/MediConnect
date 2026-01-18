package com.mediconnect.service;

import com.mediconnect.model.Appointment;
import com.mediconnect.model.Notification;
import com.mediconnect.repository.AppointmentRepository;
import com.mediconnect.repository.PatientRepository;
import com.mediconnect.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    private final AppointmentRepository repository;
    private final NotificationService notificationService;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public List<Appointment> findAll() {
        return repository.findAll();
    }

    public Optional<Appointment> findById(Long id) {
        return repository.findById(id);
    }

    public Appointment save(Appointment appointment) {
        System.out.println("Processing Appointment save request: " + appointment);

        if (appointment.getPatient() != null && appointment.getPatient().getId() != null) {
            Long patientId = appointment.getPatient().getId();
            appointment.setPatient(patientRepository.findById(patientId)
                    .orElseThrow(() -> new RuntimeException("Patient not found with ID: " + patientId)));
        } else {
            throw new RuntimeException("Patient ID is required for booking");
        }

        if (appointment.getDoctor() != null && appointment.getDoctor().getId() != null) {
            Long doctorId = appointment.getDoctor().getId();
            appointment.setDoctor(doctorRepository.findById(doctorId)
                    .orElseThrow(() -> new RuntimeException("Doctor not found with ID: " + doctorId)));
        } else {
            throw new RuntimeException("Doctor ID is required for booking");
        }

        Appointment saved = repository.save(appointment);
        System.out.println("Appointment saved successfully: " + saved.getId());

        // Notify Patient
        try {
            notificationService.notify(saved.getPatient().getId(), Notification.UserType.PATIENT,
                    "New appointment scheduled for " + saved.getDateTime() + " (" + saved.getMode() + ")");
        } catch (Exception e) {
            System.err.println("Failed to send patient notification: " + e.getMessage());
        }

        // Notify Doctor
        try {
            notificationService.notify(saved.getDoctor().getId(), Notification.UserType.DOCTOR,
                    "New appointment from patient #" + saved.getPatient().getId() + " on " + saved.getDateTime());
        } catch (Exception e) {
            System.err.println("Failed to send doctor notification: " + e.getMessage());
        }

        return saved;
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }

    public List<Appointment> findByPatientId(Long patientId) {
        return repository.findByPatient_Id(patientId);
    }

    public List<Appointment> findByDoctorId(Long doctorId) {
        return repository.findByDoctor_Id(doctorId);
    }
}
