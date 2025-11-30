import { useEffect, useState } from "react";
import { attendanceService, employeeService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function AttendanceReport() {
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({
    employeeId: "",
    from: "",
    to: "",
  });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
    if (!filters.employeeId || !filters.from || !filters.to) {
      setError("Employee, from and to dates are required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await attendanceService.getAttendanceReport(
        filters.employeeId,
        filters.from,
        filters.to
      );
      setData(res.data || []);
    } catch {
      setError("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Attendance Report</h3>
      <ErrorMessage message={error} />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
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
        <input
          type="date"
          name="from"
          value={filters.from}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <input
          type="date"
          name="to"
          value={filters.to}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <Button onClick={handleSearch}>Search</Button>
      </div>
      <Loading isVisible={loading} />
      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>Date</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Marked At</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && !loading && (
              <tr>
                <td colSpan={4} className="text-center py-3 text-xs">
                  No records
                </td>
              </tr>
            )}
            {data.map((row) => (
              <tr key={row.id} className="border-t">
                <td>{row.date}</td>
                <td>{row.status}</td>
                <td>{row.remarks}</td>
                <td>{row.markedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
