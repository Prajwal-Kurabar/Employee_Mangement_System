package com.EmpMag.EmpMangement.repository;

import com.EmpMag.EmpMangement.entity.Salary;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SalaryRepository extends JpaRepository<Salary, Long> {
    List<Salary> findByEmployeeId(Long employeeId);
    List<Salary> findByMonthAndYear(Integer month, Integer year);
}
