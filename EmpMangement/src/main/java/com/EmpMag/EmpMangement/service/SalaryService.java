package com.EmpMag.EmpMangement.service;

import com.EmpMag.EmpMangement.entity.Salary;
import com.EmpMag.EmpMangement.entity.Employee;
import com.EmpMag.EmpMangement.repository.SalaryRepository;
import com.EmpMag.EmpMangement.repository.EmployeeRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import jakarta.transaction.Transactional;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.ArrayList;

@Service
@Transactional
@RequiredArgsConstructor
public class SalaryService {

    private final SalaryRepository salaryRepository;
    private final EmployeeRepository employeeRepository;
    private final AuditLogService auditLogService;

    public Salary processSalary(Salary salary) {
        double grossSalary = salary.getBasicSalary() + salary.getAllowance();
        salary.setGrossSalary(grossSalary);
        salary.setNetSalary(grossSalary - salary.getDeduction());
        salary.setStatus("PROCESSED");

        Salary saved = salaryRepository.save(salary);
        auditLogService.logAction("CREATE", "SALARY", saved.getId(),
            "Salary processed for employee: " + saved.getEmployee().getId());
        return saved;
    }

    public List<Salary> getSalaryByEmployee(Long employeeId) {
        return salaryRepository.findByEmployeeId(employeeId);
    }

    public Map<String, Object> getDepartmentSalaryReport(Long departmentId) {
        List<Employee> employees = employeeRepository.findByDepartmentId(departmentId);
        Map<String, Object> report = new HashMap<>();

        double totalSalary = 0;
        List<Map<String, Object>> empSalary = new ArrayList<>();

        for (Employee emp : employees) {
            Map<String, Object> data = new HashMap<>();
            data.put("employeeName", emp.getFirstName() + " " + emp.getLastName());
            data.put("position", emp.getPosition());
            data.put("basicSalary", emp.getBasicSalary());
            empSalary.add(data);
            totalSalary += emp.getBasicSalary();
        }

        report.put("departmentSalaryBreakup", empSalary);
        report.put("totalDepartmentSalary", totalSalary);
        report.put("averageSalary", employees.isEmpty() ? 0 : totalSalary / employees.size());
        return report;
    }

    public Map<String, Object> getSalaryStats(Integer month, Integer year) {
        List<Salary> salaries = salaryRepository.findByMonthAndYear(month, year);
        Map<String, Object> stats = new HashMap<>();

        double totalGross = salaries.stream().mapToDouble(Salary::getGrossSalary).sum();
        double totalDeduction = salaries.stream().mapToDouble(Salary::getDeduction).sum();
        double totalNet = salaries.stream().mapToDouble(Salary::getNetSalary).sum();

        stats.put("totalGrossSalary", totalGross);
        stats.put("totalDeduction", totalDeduction);
        stats.put("totalNetSalary", totalNet);
        stats.put("processedCount", salaries.size());
        return stats;
    }
}
