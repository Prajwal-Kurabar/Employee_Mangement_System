package com.EmpMag.EmpMangement.service;

import com.EmpMag.EmpMangement.entity.AuditLog;
import com.EmpMag.EmpMangement.repository.AuditLogRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public void logAction(String action, String entity, Long entityId, String changes) {
        AuditLog log = new AuditLog();
        log.setAction(action);
        log.setEntity(entity);
        log.setEntityId(entityId);
        log.setChangedBy("SYSTEM"); // Placeholder, use SecurityContextHolder if Spring Security is added
        log.setChanges(changes);
        auditLogRepository.save(log);
    }

    public List<AuditLog> getAuditLogs(String entity, Long entityId) {
        return auditLogRepository.findByEntityAndEntityId(entity, entityId);
    }

    public List<AuditLog> getAllAuditLogs() {
        return auditLogRepository.findAll();
    }
}
