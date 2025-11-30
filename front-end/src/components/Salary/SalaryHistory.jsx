import { useEffect, useState } from "react";
import { employeeService, salaryService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function SalaryHistory() {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({
    employeeId: "",
  });
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await employeeService.getAllEmployees();
        setEmployees(res.data || []);
      } catch {
        setEmployees([]);
      }
    })();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((f) => ({ ...f, [name]: value }));
  };

  const handleSearch = async () => {
    if (!filters.employeeId) {
      setError("Employee is required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await salaryService.getSalaryByEmployee(filters.employeeId);
      setData(res.data || []);
    } catch {
      setError("Failed to load salary history");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Salary History</h3>
      <ErrorMessage message={error} />
      <div className="flex gap-2 mb-4">
        <select
          name="employeeId"
          value={filters.employeeId}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">Select Employee</option>
          {employees.map((e) => (
            <option key={e.id} value={e.id}>
              {e.firstName} {e.lastName}
            </option>
          ))}
        </select>
        <Button onClick={handleSearch}>Search</Button>
      </div>
      <Loading isVisible={loading} />
      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>Month</th>
              <th>Year</th>
              <th>Basic</th>
              <th>Allow</th>
              <th>Deduction</th>
              <th>Net</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && !loading && (
              <tr>
                <td colSpan={7} className="text-center py-3 text-xs">
                  No records
                </td>
              </tr>
            )}
            {data.map((row) => (
              <tr key={row.id} className="border-t">
                <td>{row.month}</td>
                <td>{row.year}</td>
                <td>{row.basicSalary}</td>
                <td>{row.allowance}</td>
                <td>{row.deduction}</td>
                <td>{row.netSalary}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
