import { useEffect, useState } from "react";
import { attendanceService, employeeService } from "../../services/employeeService";
import Input from "../Common/Input";
import Select from "../Common/Select";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";

const statusOptions = [
  "PRESENT",
  "ABSENT",
  "HALF_DAY",
  "LEAVE",
].map((v) => ({ value: v, label: v }));

export default function AttendanceForm() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employeeId: "",
    date: new Date().toISOString().slice(0, 10),
    status: "PRESENT",
    remarks: "",
  });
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
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employeeId) {
      setError("Employee is required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      await attendanceService.markAttendance({
        employeeId: form.employeeId,
        date: form.date,
        status: form.status,
        remarks: form.remarks,
      });
      toast.success("Attendance marked");
    } catch (err) {
      setError("Failed to mark attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 max-w-xl">
      <h3 className="font-semibold mb-3">Mark Attendance</h3>
      <ErrorMessage message={error} />
      <form onSubmit={handleSubmit}>
        <Select
          label="Employee"
          name="employeeId"
          value={form.employeeId}
          onChange={handleChange}
          options={employees.map((e) => ({
            value: e.id,
            label: `${e.firstName} ${e.lastName}`,
          }))}
          required
        />
        <Input
          label="Date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <Select
          label="Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          options={statusOptions}
          required
        />
        <div className="mb-3">
          <label className="block text-xs font-semibold mb-1">
            Remarks
          </label>
          <textarea
            name="remarks"
            value={form.remarks}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="secondary" typeHtml="button">
            Cancel
          </Button>
          <Button type="primary" typeHtml="submit">
            Submit
          </Button>
        </div>
        <Loading isVisible={loading} />
      </form>
    </div>
  );
}
