import axios from "axios";
import { API_ENDPOINTS } from "./api";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error?.response || error);
    throw error;
  }
);

export const employeeService = {
  createEmployee: (data) =>
    axiosInstance.post(API_ENDPOINTS.EMPLOYEE_CREATE, data),
  getAllEmployees: () => axiosInstance.get(API_ENDPOINTS.EMPLOYEE_GET_ALL),
  getEmployeeById: (id) =>
    axiosInstance.get(API_ENDPOINTS.EMPLOYEE_GET_BY_ID(id)),
  updateEmployee: (id, data) =>
    axiosInstance.put(API_ENDPOINTS.EMPLOYEE_UPDATE(id), data),
  deleteEmployee: (id) =>
    axiosInstance.delete(API_ENDPOINTS.EMPLOYEE_DELETE(id)),
  getEmployeesByDepartment: (deptId) =>
    axiosInstance.get(API_ENDPOINTS.EMPLOYEE_BY_DEPARTMENT(deptId)),
};

export const attendanceService = {
  markAttendance: (data) =>
    axiosInstance.post(API_ENDPOINTS.ATTENDANCE_CREATE, data),
  getAttendanceByEmployee: (empId) =>
    axiosInstance.get(API_ENDPOINTS.ATTENDANCE_GET_BY_EMPLOYEE(empId)),
  getAttendanceReport: (empId, startDate, endDate) =>
    axiosInstance.get(
      `${API_ENDPOINTS.ATTENDANCE_REPORT(
        empId
      )}?startDate=${startDate}&endDate=${endDate}`
    ),
  getDepartmentStats: (deptId, startDate, endDate) =>
    axiosInstance.get(
      `${API_ENDPOINTS.ATTENDANCE_DEPT_STATS(
        deptId
      )}?startDate=${startDate}&endDate=${endDate}`
    ),
};

export const salaryService = {
  processSalary: (data) =>
    axiosInstance.post(API_ENDPOINTS.SALARY_CREATE, data),
  getSalaryByEmployee: (empId) =>
    axiosInstance.get(API_ENDPOINTS.SALARY_GET_BY_EMPLOYEE(empId)),
  getDepartmentReport: (deptId) =>
    axiosInstance.get(API_ENDPOINTS.SALARY_DEPT_REPORT(deptId)),
  getSalaryStats: (month, year) =>
    axiosInstance.get(
      `${API_ENDPOINTS.SALARY_STATS}?month=${month}&year=${year}`
    ),
};

export const auditService = {
  getAllAuditLogs: () => axiosInstance.get(API_ENDPOINTS.AUDIT_GET_ALL),
  getAuditLogsByEntity: (entity, entityId) =>
    axiosInstance.get(API_ENDPOINTS.AUDIT_GET_BY_ENTITY(entity, entityId)),
};

export default axiosInstance;
