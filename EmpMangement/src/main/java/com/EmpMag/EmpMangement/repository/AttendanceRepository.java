package com.EmpMag.EmpMangement.repository;

import com.EmpMag.EmpMangement.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByEmployeeId(Long employeeId);
    List<Attendance> findByEmployeeIdAndAttendanceDateBetween(Long id, LocalDate start, LocalDate end);
}
