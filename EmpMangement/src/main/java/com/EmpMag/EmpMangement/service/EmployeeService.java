package com.EmpMag.EmpMangement.service;

import com.EmpMag.EmpMangement.entity.Employee;
import com.EmpMag.EmpMangement.repository.EmployeeRepository;
import com.EmpMag.EmpMangement.repository.DepartmentRepository;
import com.EmpMag.EmpMangement.service.AuditLogService;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final AuditLogService auditLogService;

    public Employee createEmployee(Employee employee) {
        Employee saved = employeeRepository.save(employee);
        auditLogService.logAction("CREATE", "EMPLOYEE", saved.getId(), 
            "NEW EMPLOYEE: " + saved.getFirstName());
        return saved;
    }

    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee employee = employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not found"));

        String oldData = employee.toString();
        employee.setFirstName(employeeDetails.getFirstName());
        employee.setLastName(employeeDetails.getLastName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setPhone(employeeDetails.getPhone());
        employee.setPosition(employeeDetails.getPosition());
        employee.setBasicSalary(employeeDetails.getBasicSalary());
        employee.setDepartment(employeeDetails.getDepartment());
        employee.setStatus(employeeDetails.getStatus());
        employee.setUpdatedAt(LocalDateTime.now());

        Employee updated = employeeRepository.save(employee);
        auditLogService.logAction("UPDATE", "EMPLOYEE", id, "Updated from: " + oldData);
        return updated;
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
        auditLogService.logAction("DELETE", "EMPLOYEE", id, "Employee Deleted");
    }

    public Employee getEmployee(Long id) {
        return employeeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public List<Employee> getEmployeesByDepartment(Long departmentId) {
        return employeeRepository.findByDepartmentId(departmentId);
    }
}
