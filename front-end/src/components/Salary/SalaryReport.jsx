import { useState } from "react";
import { salaryService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function SalaryReport() {
  const [deptId, setDeptId] = useState("");
  const [summary, setSummary] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!deptId) {
      setError("Department ID is required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await salaryService.getDepartmentReport(deptId);
      setSummary({
        totalSalary: res.data.totalDepartmentSalary,
        average: res.data.averageSalary,
        totalEmployees: res.data.totalEmployees,
      });
      setEmployees(res.data.employees || []);
    } catch {
      setError("Failed to load department report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Department Salary Report</h3>
      <ErrorMessage message={error} />
      <div className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Department ID"
          value={deptId}
          onChange={(e) => setDeptId(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <Button onClick={handleGenerate}>Generate Report</Button>
      </div>
      <Loading isVisible={loading} />
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 text-sm">
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Total Department Salary</p>
            <p className="font-semibold">{summary.totalSalary}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Average Salary</p>
            <p className="font-semibold">{summary.average}</p>
          </div>
          <div className="p-3 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Total Employees</p>
            <p className="font-semibold">{summary.totalEmployees}</p>
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>Employee Name</th>
              <th>Position</th>
              <th>Basic Salary</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 && !loading && (
              <tr>
                <td colSpan={3} className="text-center py-3 text-xs">
                  No employees
                </td>
              </tr>
            )}
            {employees.map((e, idx) => (
              <tr key={idx} className="border-t">
                <td>{e.name}</td>
                <td>{e.position}</td>
                <td>{e.basicSalary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
