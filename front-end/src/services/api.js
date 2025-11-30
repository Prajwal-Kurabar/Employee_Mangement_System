const API_BASE_URL = "http://localhost:8080/api";

export const API_ENDPOINTS = {
  // Employee endpoints
  EMPLOYEE_CREATE: `${API_BASE_URL}/employees`,
  EMPLOYEE_GET_ALL: `${API_BASE_URL}/employees`,
  EMPLOYEE_GET_BY_ID: (id) => `${API_BASE_URL}/employees/${id}`,
  EMPLOYEE_UPDATE: (id) => `${API_BASE_URL}/employees/${id}`,
  EMPLOYEE_DELETE: (id) => `${API_BASE_URL}/employees/${id}`,
  EMPLOYEE_BY_DEPARTMENT: (deptId) => `${API_BASE_URL}/employees/department/${deptId}`,

  // Attendance endpoints
  ATTENDANCE_CREATE: `${API_BASE_URL}/attendance`,
  ATTENDANCE_GET_BY_EMPLOYEE: (empId) =>
    `${API_BASE_URL}/attendance/employee/${empId}`,
  ATTENDANCE_REPORT: (empId) =>
    `${API_BASE_URL}/attendance/report/${empId}`,
  ATTENDANCE_DEPT_STATS: (deptId) =>
    `${API_BASE_URL}/attendance/department/${deptId}/stats`,

  // Salary endpoints
  SALARY_CREATE: `${API_BASE_URL}/salary`,
  SALARY_GET_BY_EMPLOYEE: (empId) =>
    `${API_BASE_URL}/salary/employee/${empId}`,
  SALARY_DEPT_REPORT: (deptId) =>
    `${API_BASE_URL}/salary/department/${deptId}/report`,
  SALARY_STATS: `${API_BASE_URL}/salary/stats`,

  // Audit endpoints
  AUDIT_GET_ALL: `${API_BASE_URL}/audit`,
  AUDIT_GET_BY_ENTITY: (entity, entityId) =>
    `${API_BASE_URL}/audit/${entity}/${entityId}`,
};

export default API_BASE_URL;
