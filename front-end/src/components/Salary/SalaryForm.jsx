import { useEffect, useState } from "react";
import { employeeService, salaryService } from "../../services/employeeService";
import Input from "../Common/Input";
import Select from "../Common/Select";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";
import { toast } from "react-toastify";

export default function SalaryForm() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employeeId: "",
    month: "",
    year: "",
    basicSalary: "",
    allowance: "",
    deduction: "",
  });
  const [gross, setGross] = useState(0);
  const [net, setNet] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const months = Array.from({ length: 12 }, (_, i) => ({
    value: i + 1,
    label: i + 1,
  }));

  const years = [2024, 2025, 2026].map((y) => ({ value: y, label: y }));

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

  useEffect(() => {
    const basic = Number(form.basicSalary) || 0;
    const allowance = Number(form.allowance) || 0;
    const deduction = Number(form.deduction) || 0;
    const g = basic + allowance;
    const n = g - deduction;
    setGross(g);
    setNet(n);
  }, [form.basicSalary, form.allowance, form.deduction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.employeeId || !form.month || !form.year) {
      setError("Employee, month and year are required");
      return;
    }
    if (gross <= 0 || net <= 0) {
      setError("Salary amounts must be positive");
      return;
    }
    try {
      setError("");
      setLoading(true);
      await salaryService.processSalary({
        employeeId: form.employeeId,
        month: form.month,
        year: form.year,
        basicSalary: Number(form.basicSalary),
        allowance: Number(form.allowance),
        deduction: Number(form.deduction),
        grossSalary: gross,
        netSalary: net,
      });
      toast.success("Salary processed");
    } catch {
      setError("Failed to process salary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 max-w-xl">
      <h3 className="font-semibold mb-3">Process Salary</h3>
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
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Month"
            name="month"
            value={form.month}
            onChange={handleChange}
            options={months}
            required
          />
          <Select
            label="Year"
            name="year"
            value={form.year}
            onChange={handleChange}
            options={years}
            required
          />
        </div>
        <Input
          label="Basic Salary"
          type="number"
          name="basicSalary"
          value={form.basicSalary}
          onChange={handleChange}
          required
        />
        <Input
          label="Allowance"
          type="number"
          name="allowance"
          value={form.allowance}
          onChange={handleChange}
          required
        />
        <Input
          label="Deduction"
          type="number"
          name="deduction"
          value={form.deduction}
          onChange={handleChange}
          required
        />
        <div className="grid grid-cols-2 gap-3 text-sm mt-2">
          <div className="p-2 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Gross Salary</p>
            <p className="font-semibold">{gross}</p>
          </div>
          <div className="p-2 bg-gray-50 rounded border">
            <p className="text-xs text-gray-500">Net Salary</p>
            <p className="font-semibold">{net}</p>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4">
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
