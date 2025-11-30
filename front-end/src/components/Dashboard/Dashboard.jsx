import { useEffect, useState } from "react";
import StatCard from "./StatCard";
import {
  employeeService,
  salaryService,
  attendanceService,
  auditService,
} from "../../services/employeeService";
import Loading from "../Common/Loading";
import ErrorMessage from "../Common/ErrorMessage";
import {
  FaUsers,
  FaCheckCircle,
  FaBuilding,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    departmentCount: 0,
    thisMonthSalary: 0,
    attendanceToday: [],
    recentAudit: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      // --------------------------------------------------
      // 1️⃣ Employees
      // --------------------------------------------------
      const empRes = await employeeService.getAllEmployees();
      const employees = Array.isArray(empRes.data) ? empRes.data : [];

      const totalEmployees = employees.length;
      const activeEmployees = employees.filter((e) => e.status === "ACTIVE").length;

      const departments = new Set(
        employees
          .map((e) => e.department && e.department.name)
          .filter(Boolean)
      );

      // --------------------------------------------------
      // 2️⃣ Salary Stats
      // --------------------------------------------------
      const now = new Date();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();

      let thisMonthSalary = 0;
      try {
        const salaryStatsRes = await salaryService.getSalaryStats(month, year);
        thisMonthSalary = salaryStatsRes.data?.totalNetSalary || 0;
      } catch {
        thisMonthSalary = 0;
      }

      // --------------------------------------------------
      // 3️⃣ Attendance Today
      // --------------------------------------------------
      const today = new Date().toISOString().slice(0, 10);
      let attendanceToday = [];

      try {
        const attRes = await attendanceService.getDepartmentStats(0, today, today);

        // **SAFETY FIX**
        attendanceToday = Array.isArray(attRes.data) ? attRes.data : [];
      } catch {
        attendanceToday = [];
      }

      // --------------------------------------------------
      // 4️⃣ Recent Audit Logs
      // --------------------------------------------------
      let recentAudit = [];
      try {
        const auditRes = await auditService.getAllAuditLogs();
        const allAudit = Array.isArray(auditRes.data) ? auditRes.data : [];
        recentAudit = allAudit.slice(0, 10);
      } catch {
        recentAudit = [];
      }

      // --------------------------------------------------
      // SET ALL FINAL STATS
      // --------------------------------------------------
      setStats({
        totalEmployees,
        activeEmployees,
        departmentCount: departments.size,
        thisMonthSalary,
        attendanceToday,
        recentAudit,
      });
    } catch (err) {
      setError("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

      <ErrorMessage message={error} />
      <Loading isVisible={loading} />

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Employees" value={stats.totalEmployees} icon={FaUsers} />
        <StatCard title="Active Employees" value={stats.activeEmployees} icon={FaCheckCircle} />
        <StatCard title="Departments" value={stats.departmentCount} icon={FaBuilding} />
        <StatCard title="This Month Net Salary" value={stats.thisMonthSalary} icon={FaMoneyBillWave} />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Attendance Today */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="font-semibold mb-3">Attendance Today</h3>

          <div className="overflow-x-auto">
            <table className="text-sm w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-3 py-2">Employee</th>
                  <th className="px-3 py-2">Present</th>
                  <th className="px-3 py-2">Present %</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(stats.attendanceToday) && stats.attendanceToday.length > 0 ? (
                  stats.attendanceToday.map((row, idx) => (
                    <tr key={idx} className="border-t">
                      <td className="px-3 py-2">{row.employeeName || row.employee}</td>
                      <td className="px-3 py-2">
                        <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                          {row.present}
                        </span>
                      </td>
                      <td className="px-3 py-2">{row.presentPercentage}%</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="text-center text-xs py-3">
                      No attendance data today
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Audit Logs */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="font-semibold mb-3">Recent Audit Logs</h3>

          <div className="overflow-x-auto">
            <table className="text-sm w-full">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-3 py-2">Action</th>
                  <th className="px-3 py-2">Entity</th>
                  <th className="px-3 py-2">Changed By</th>
                  <th className="px-3 py-2">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(stats.recentAudit) && stats.recentAudit.length > 0 ? (
                  stats.recentAudit.map((log) => (
                    <tr key={log.id} className="border-t text-xs">
                      <td className="px-3 py-2">
                        <span
                          className={`px-2 py-1 rounded-full ${
                            log.action === "CREATE"
                              ? "bg-green-100 text-green-700"
                              : log.action === "UPDATE"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="px-3 py-2">{log.entity}</td>
                      <td className="px-3 py-2">{log.changedBy}</td>
                      <td className="px-3 py-2">{log.timestamp}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center text-xs py-3">
                      No recent audit logs
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
