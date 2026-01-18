package com.mediconnect.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "audit_logs")
public class AuditLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "log_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "record_id")
    private HealthRecord healthRecord;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    @JsonProperty("recordId")
    public Long getRecordId() {
        return healthRecord != null ? healthRecord.getId() : null;
    }

    @JsonProperty("recordId")
    public void setRecordId(Long recordId) {
        if (this.healthRecord == null)
            this.healthRecord = new HealthRecord();
        this.healthRecord.setId(recordId);
    }

    @JsonProperty("doctorId")
    public Long getDoctorId() {
        return doctor != null ? doctor.getId() : null;
    }

    @JsonProperty("doctorId")
    public void setDoctorId(Long doctorId) {
        if (this.doctor == null)
            this.doctor = new Doctor();
        this.doctor.setId(doctorId);
    }

    @Column(name = "action")
    private String action;

    @Column(name = "action_date")
    private LocalDateTime actionDate = LocalDateTime.now();

    @Column(name = "details")
    private String details;
}
