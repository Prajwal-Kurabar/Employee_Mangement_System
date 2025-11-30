package com.EmpMag.EmpMangement.controller;

import com.EmpMag.EmpMangement.entity.Salary;
import com.EmpMag.EmpMangement.service.SalaryService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/salary")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SalaryController {

    private final SalaryService salaryService;

    @PostMapping
    public ResponseEntity<Salary> processSalary(@RequestBody Salary salary) {
        return ResponseEntity.ok(salaryService.processSalary(salary));
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Salary>> getSalaryByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(salaryService.getSalaryByEmployee(employeeId));
    }

    @GetMapping("/department/{departmentId}/report")
    public ResponseEntity<Map<String, Object>> getDepartmentSalaryReport(@PathVariable Long departmentId) {
        return ResponseEntity.ok(salaryService.getDepartmentSalaryReport(departmentId));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getSalaryStats(
            @RequestParam Integer month,
            @RequestParam Integer year) {
        return ResponseEntity.ok(salaryService.getSalaryStats(month, year));
    }
}
