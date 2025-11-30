package com.EmpMag.EmpMangement.entity;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;


import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String action;        // CREATE, UPDATE, DELETE
    private String entity;        // EMPLOYEE, ATTENDANCE, SALARY, etc.
    private Long entityId;
    private String changedBy;
    private String changes;       // JSON format
    
    private LocalDateTime timestamp = LocalDateTime.now(); // No @Temporal
}
