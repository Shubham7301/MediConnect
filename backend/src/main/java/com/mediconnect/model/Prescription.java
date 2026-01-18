package com.mediconnect.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "prescriptions")
public class Prescription {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "prescription_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id")
    @JsonIgnore
    private Patient patient;

    @JsonProperty("patientId")
    public Long getPatientId() {
        return patient != null ? patient.getId() : null;
    }

    @JsonProperty("patientId")
    public void setPatientId(Long patientId) {
        if (this.patient == null)
            this.patient = new Patient();
        this.patient.setId(patientId);
    }

    @Column(name = "medication_list")
    private String medicationList;
    @Column(name = "dosage")
    private String dosage;
    @Column(name = "status")
    private String status; // ACTIVE, FILLED, ETC.

    @Column(name = "adherence_status")
    private String adherenceStatus; // PENDING, TAKEN, MISSED
}
