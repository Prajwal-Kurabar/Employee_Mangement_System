package com.EmpMag.EmpMangement.service;

import com.EmpMag.EmpMangement.entity.Attendance;
import com.EmpMag.EmpMangement.entity.Employee;
import com.EmpMag.EmpMangement.repository.AttendanceRepository;
import com.EmpMag.EmpMangement.repository.EmployeeRepository;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;

import java.time.LocalDate;
import java.util.*;



@Service
@Transactional
@RequiredArgsConstructor
public class AttendanceService {
    private final AttendanceRepository attendanceRepository;
    private final AuditLogService auditLogService;
    private final EmployeeRepository employeeRepository;

    public Attendance markAttendance(Attendance attendance) {
        Attendance saved = attendanceRepository.save(attendance);
        auditLogService.logAction("CREATE", "ATTENDANCE", saved.getId(), 
            "Attendance marked for employee: " + saved.getEmployee().getId());
        return saved;
    }

    public List<Attendance> getAttendanceByEmployee(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }

    public List<Attendance> getAttendanceReport(Long employeeId, LocalDate startDate, LocalDate endDate) {
        return attendanceRepository.findByEmployeeIdAndAttendanceDateBetween(employeeId, startDate, endDate);
    }

    public Map<String, Object> getDepartmentAttendanceStats(Long departmentId, LocalDate startDate, LocalDate endDate) {
        List<Employee> employees = employeeRepository.findByDepartmentId(departmentId);
        Map<String, Object> stats = new HashMap<>();
        
        List<Map<String, Object>> empAttendance = new ArrayList<>();
        for (Employee emp : employees) {
            Map<String, Object> empData = new HashMap<>();
            List<Attendance> records = attendanceRepository.findByEmployeeIdAndAttendanceDateBetween(emp.getId(), startDate, endDate);
            
            long presentDays = records.stream().filter(a -> a.getStatus().equals("PRESENT")).count();
            long absentDays = records.stream().filter(a -> a.getStatus().equals("ABSENT")).count();
            long halfDays = records.stream().filter(a -> a.getStatus().equals("HALF_DAY")).count();
            
            empData.put("employeeName", emp.getFirstName() + " " + emp.getLastName());
            empData.put("presentDays", presentDays);
            empData.put("absentDays", absentDays);
            empData.put("halfDays", halfDays);
            empData.put("presentPercentage", (presentDays * 100.0) / records.size());
            empAttendance.add(empData);
        }
        
        stats.put("departmentAttendance", empAttendance);
        stats.put("totalEmployees", employees.size());
        return stats;
    }
}