package com.EmpMag.EmpMangement.controller;

import com.EmpMag.EmpMangement.entity.AuditLog;
import com.EmpMag.EmpMangement.service.AuditLogService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuditController {

    private final AuditLogService auditLogService;

    @GetMapping
    public ResponseEntity<List<AuditLog>> getAllAuditLogs() {
        return ResponseEntity.ok(auditLogService.getAllAuditLogs());
    }

    @GetMapping("/{entity}/{entityId}")
    public ResponseEntity<List<AuditLog>> getAuditLogs(
            @PathVariable String entity,
            @PathVariable Long entityId) {
        return ResponseEntity.ok(auditLogService.getAuditLogs(entity, entityId));
    }
}
