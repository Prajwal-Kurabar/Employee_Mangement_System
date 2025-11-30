import { useEffect, useState, useMemo } from "react";
import { employeeService } from "../../services/employeeService";
import Loading from "../Common/Loading";
import ErrorMessage from "../Common/ErrorMessage";
import Button from "../Common/Button";
import Modal from "../Common/Modal";
import ConfirmDialog from "../Common/ConfirmDialog";
import EmployeeForm from "./EmployeeForm";
import { toast } from "react-toastify";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [confirm, setConfirm] = useState({ open: false, id: null });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await employeeService.getAllEmployees();
      setEmployees(res.data || []);
    } catch (err) {
      setError("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingEmployee(null);
    setShowForm(true);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setConfirm({ open: true, id });
  };

  const confirmDelete = async () => {
    try {
      await employeeService.deleteEmployee(confirm.id);
      toast.success("Employee deleted");
      setConfirm({ open: false, id: null });
      loadEmployees();
    } catch (err) {
      toast.error("Failed to delete employee");
    }
  };

  const handleSubmitForm = async (formData) => {
    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee.id, formData);
        toast.success("Employee updated");
      } else {
        await employeeService.createEmployee(formData);
        toast.success("Employee created");
      }

      setShowForm(false);
      setEditingEmployee(null);
      loadEmployees();
    } catch (err) {
      toast.error(err.response?.data?.message || "Save failed");
    }
  };

  const departmentOptions = useMemo(() => {
    const set = new Set(
      employees
        .map((e) => e.department && e.department.name)
        .filter(Boolean)
    );
    return [...set];
  }, [employees]);

  const filteredEmployees = employees.filter((e) => {
    const matchSearch =
      e.firstName?.toLowerCase().includes(search.toLowerCase()) ||
      e.lastName?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase());
    const matchDept = departmentFilter
      ? e.department?.name === departmentFilter
      : true;
    return matchSearch && matchDept;
  });

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div className="flex gap-2">
          <Button onClick={handleCreate}>+ Add Employee</Button>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select
            className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-48"
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            <option value="">All Departments</option>
            {departmentOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          <input
            className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-64"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <ErrorMessage message={error} />
      <Loading isVisible={loading} />

      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length === 0 && !loading && (
              <tr>
                <td colSpan={7} className="text-center py-4 text-xs">
                  No employees found
                </td>
              </tr>
            )}
            {filteredEmployees.map((e) => (
              <tr key={e.id} className="border-t">
                <td>{e.id}</td>
                <td>
                  {e.firstName} {e.lastName}
                </td>
                <td>{e.email}</td>
                <td>{e.position}</td>
                <td>{e.department?.name || "-"}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      e.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : e.status === "SUSPENDED"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {e.status}
                  </span>
                </td>
                <td className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      type="secondary"
                      size="sm"
                      onClick={() => handleEdit(e)}
                    >
                      Edit
                    </Button>
                    <Button
                      type="danger"
                      size="sm"
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={showForm}
        onClose={() => {
          setShowForm(false);
          setEditingEmployee(null);
        }}
        title={editingEmployee ? "Edit Employee" : "Add Employee"}
      >
        <EmployeeForm
          initialData={editingEmployee}
          onSubmit={handleSubmitForm}
          onCancel={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      </Modal>

      <ConfirmDialog
        isOpen={confirm.open}
        message="Are you sure you want to delete this employee?"
        onCancel={() => setConfirm({ open: false, id: null })}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
