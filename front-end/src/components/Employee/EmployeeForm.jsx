import { useState, useEffect } from "react";
import Input from "../Common/Input";
import Select from "../Common/Select";
import Button from "../Common/Button";

const statusOptions = [
  { value: "ACTIVE", label: "ACTIVE" },
  { value: "INACTIVE", label: "INACTIVE" },
  { value: "SUSPENDED", label: "SUSPENDED" },
];

export default function EmployeeForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    basicSalary: "",
    joiningDate: "",
    departmentId: "",
    status: "ACTIVE",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        position: initialData.position || "",
        basicSalary: initialData.basicSalary || "",
        joiningDate: initialData.joiningDate?.slice(0, 10) || "",
        departmentId: initialData.department?.id || "",
        status: initialData.status || "ACTIVE",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Invalid email format";
    if (!/^\d{10}$/.test(form.phone || ""))
      newErrors.phone = "Phone must be 10 digits";
    if (!form.position) newErrors.position = "Position is required";
    if (!form.basicSalary || Number(form.basicSalary) <= 0)
      newErrors.basicSalary = "Salary must be positive";
    if (!form.joiningDate) newErrors.joiningDate = "Joining date is required";
    if (!form.departmentId) newErrors.departmentId = "Department is required";
    if (!form.status) newErrors.status = "Status is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      basicSalary: Number(form.basicSalary),
    };

    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Input
          label="First Name"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          error={errors.firstName}
          required
        />
        <Input
          label="Last Name"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          error={errors.lastName}
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          required
        />
        <Input
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          required
        />
        <Input
          label="Position"
          name="position"
          value={form.position}
          onChange={handleChange}
          error={errors.position}
          required
        />
        <Input
          label="Basic Salary"
          name="basicSalary"
          type="number"
          value={form.basicSalary}
          onChange={handleChange}
          error={errors.basicSalary}
          required
        />
        <Input
          label="Joining Date"
          type="date"
          name="joiningDate"
          value={form.joiningDate}
          onChange={handleChange}
          error={errors.joiningDate}
          required
        />
        <Input
          label="Department ID"
          name="departmentId"
          value={form.departmentId}
          onChange={handleChange}
          error={errors.departmentId}
          required
        />
        <Select
          label="Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          options={statusOptions}
          error={errors.status}
          required
        />
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <Button type="secondary" onClick={onCancel} typeHtml="button">
          Cancel
        </Button>
        <Button type="primary" typeHtml="submit">
          Save
        </Button>
      </div>
    </form>
  );
}
