package com.mediconnect.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "health_reports")
public class HealthReport {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "report_id")
    private Long id;

    @Column(name = "recovery_rate")
    private Double recoveryRate;
    @Column(name = "readmission_rate")
    private Double readmissionRate;
    @Column(name = "generated_date")
    private LocalDate generatedDate;
}
