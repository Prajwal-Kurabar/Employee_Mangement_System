import React, { useState, useEffect } from 'react';
import { Users, Calendar, DollarSign, FileText, Plus, Edit2, Trash2, Search, Menu, X, TrendingUp, Award, Clock } from 'lucide-react';

const API_BASE = 'http://localhost:8080';

const EmployeeManagementSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    todayPresent: 0,
    monthlySalary: 0,
    recentLogs: 0
  });

  // Form states
  const [employeeForm, setEmployeeForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', 
    position: '', basicSalary: '', joiningDate: '', 
    department: { id: '' }, status: 'ACTIVE'
  });

  const [attendanceForm, setAttendanceForm] = useState({
    employee: { id: '' }, attendanceDate: '', status: 'PRESENT', remarks: ''
  });

  const [salaryForm, setSalaryForm] = useState({
    employee: { id: '' }, month: '', year: '', 
    basicSalary: '', allowance: '', deduction: ''
  });

  // Fetch data functions
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/employees`);
      const data = await res.json();
      setEmployees(data);
      setStats(prev => ({ ...prev, totalEmployees: data.length }));
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
    setLoading(false);
  };

  const fetchAuditLogs = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/audit`);
      const data = await res.json();
      setAuditLogs(data);
      setStats(prev => ({ ...prev, recentLogs: data.length }));
    } catch (error) {
      console.error('Error fetching audit logs:', error);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchAuditLogs();
  }, []);

  // Create Employee
  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/employees`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeForm)
      });
      if (res.ok) {
        fetchEmployees();
        setShowModal(false);
        resetEmployeeForm();
      }
    } catch (error) {
      console.error('Error creating employee:', error);
    }
    setLoading(false);
  };

  // Update Employee
  const handleUpdateEmployee = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/employees/${selectedEmployee.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeForm)
      });
      if (res.ok) {
        fetchEmployees();
        setShowModal(false);
        resetEmployeeForm();
      }
    } catch (error) {
      console.error('Error updating employee:', error);
    }
    setLoading(false);
  };

  // Delete Employee
  const handleDeleteEmployee = async (id) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    setLoading(true);
    try {
      await fetch(`${API_BASE}/api/employees/${id}`, { method: 'DELETE' });
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
    setLoading(false);
  };

  // Mark Attendance
  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceForm)
      });
      if (res.ok) {
        setShowModal(false);
        resetAttendanceForm();
        alert('Attendance marked successfully!');
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
    setLoading(false);
  };

  // Process Salary
  const handleProcessSalary = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/salary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(salaryForm)
      });
      if (res.ok) {
        setShowModal(false);
        resetSalaryForm();
        alert('Salary processed successfully!');
      }
    } catch (error) {
      console.error('Error processing salary:', error);
    }
    setLoading(false);
  };

  const resetEmployeeForm = () => {
    setEmployeeForm({
      firstName: '', lastName: '', email: '', phone: '', 
      position: '', basicSalary: '', joiningDate: '', 
      department: { id: '' }, status: 'ACTIVE'
    });
    setSelectedEmployee(null);
  };

  const resetAttendanceForm = () => {
    setAttendanceForm({
      employee: { id: '' }, attendanceDate: '', status: 'PRESENT', remarks: ''
    });
  };

  const resetSalaryForm = () => {
    setSalaryForm({
      employee: { id: '' }, month: '', year: '', 
      basicSalary: '', allowance: '', deduction: ''
    });
  };

  const openCreateModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setSelectedEmployee(employee);
    setEmployeeForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      position: employee.position,
      basicSalary: employee.basicSalary,
      joiningDate: employee.joiningDate,
      department: { id: employee.department?.id || '' },
      status: employee.status
    });
    setModalType('editEmployee');
    setShowModal(true);
  };

  const filteredEmployees = employees.filter(emp => 
    emp.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-indigo-600 to-purple-700 text-white transition-all duration-300 shadow-2xl`}>
        <div className="p-4 flex items-center justify-between border-b border-indigo-500">
          {sidebarOpen && <h1 className="text-xl font-bold">EMS Pro</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-indigo-700 rounded-lg">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="mt-6">
          {[
            { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
            { id: 'employees', icon: Users, label: 'Employees' },
            { id: 'attendance', icon: Calendar, label: 'Attendance' },
            { id: 'salary', icon: DollarSign, label: 'Salary' },
            { id: 'audit', icon: FileText, label: 'Audit Logs' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-indigo-700 transition-colors ${
                activeTab === item.id ? 'bg-indigo-800 border-l-4 border-yellow-400' : ''
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white shadow-md p-6 border-b-4 border-gradient-to-r from-indigo-500 to-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h2>
              <p className="text-gray-600 mt-1">Manage your workforce efficiently</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500 w-64"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { title: 'Total Employees', value: stats.totalEmployees, icon: Users, color: 'from-blue-500 to-blue-600', textColor: 'text-blue-600' },
                { title: 'Present Today', value: stats.todayPresent, icon: Award, color: 'from-green-500 to-green-600', textColor: 'text-green-600' },
                { title: 'Monthly Payroll', value: `₹${stats.monthlySalary.toLocaleString()}`, icon: DollarSign, color: 'from-purple-500 to-purple-600', textColor: 'text-purple-600' },
                { title: 'Recent Activities', value: stats.recentLogs, icon: Clock, color: 'from-orange-500 to-orange-600', textColor: 'text-orange-600' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow p-6 border-t-4 border-transparent hover:border-indigo-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                      <p className={`text-3xl font-bold mt-2 ${stat.textColor}`}>{stat.value}</p>
                    </div>
                    <div className={`p-4 bg-gradient-to-br ${stat.color} rounded-full`}>
                      <stat.icon className="text-white" size={28} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Users className="text-indigo-600" />
                  Recent Employees
                </h3>
                <div className="space-y-3">
                  {employees.slice(0, 5).map(emp => (
                    <div key={emp.id} className="flex items-center justify-between p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                          {emp.firstName?.[0]}{emp.lastName?.[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{emp.firstName} {emp.lastName}</p>
                          <p className="text-sm text-gray-600">{emp.position}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        emp.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {emp.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FileText className="text-purple-600" />
                  Recent Activities
                </h3>
                <div className="space-y-3">
                  {auditLogs.slice(0, 5).map(log => (
                    <div key={log.id} className="flex items-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        log.action === 'CREATE' ? 'bg-green-500' : 
                        log.action === 'UPDATE' ? 'bg-blue-500' : 'bg-red-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-800">{log.action} - {log.entity}</p>
                        <p className="text-xs text-gray-600 mt-1">{new Date(log.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Employees Tab */}
        {activeTab === 'employees' && (
          <div className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">Employee Directory</h3>
              <button
                onClick={() => openCreateModal('createEmployee')}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                <Plus size={20} />
                Add Employee
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">ID</th>
                      <th className="px-6 py-4 text-left">Name</th>
                      <th className="px-6 py-4 text-left">Email</th>
                      <th className="px-6 py-4 text-left">Position</th>
                      <th className="px-6 py-4 text-left">Salary</th>
                      <th className="px-6 py-4 text-left">Status</th>
                      <th className="px-6 py-4 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredEmployees.map((emp, idx) => (
                      <tr key={emp.id} className={`hover:bg-indigo-50 transition-colors ${idx % 2 === 0 ? 'bg-gray-50' : ''}`}>
                        <td className="px-6 py-4 font-semibold text-indigo-600">#{emp.id}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                              {emp.firstName?.[0]}{emp.lastName?.[0]}
                            </div>
                            <span className="font-semibold">{emp.firstName} {emp.lastName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{emp.email}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                            {emp.position}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold text-green-600">₹{emp.basicSalary?.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            emp.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {emp.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => openEditModal(emp)}
                              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteEmployee(emp.id)}
                              className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Tab */}
        {activeTab === 'attendance' && (
          <div className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">Attendance Management</h3>
              <button
                onClick={() => openCreateModal('markAttendance')}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                <Plus size={20} />
                Mark Attendance
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <Calendar className="mx-auto text-indigo-600 mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Attendance Tracking</h3>
              <p className="text-gray-600">Click "Mark Attendance" to record employee attendance</p>
            </div>
          </div>
        )}

        {/* Salary Tab */}
        {activeTab === 'salary' && (
          <div className="p-6">
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-800">Salary Processing</h3>
              <button
                onClick={() => openCreateModal('processSalary')}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                <Plus size={20} />
                Process Salary
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <DollarSign className="mx-auto text-indigo-600 mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Payroll Management</h3>
              <p className="text-gray-600">Process and manage employee salaries efficiently</p>
            </div>
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'audit' && (
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Audit Trail</h3>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left">ID</th>
                      <th className="px-6 py-4 text-left">Action</th>
                      <th className="px-6 py-4 text-left">Entity</th>
                      <th className="px-6 py-4 text-left">Entity ID</th>
                      <th className="px-6 py-4 text-left">Changed By</th>
                      <th className="px-6 py-4 text-left">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {auditLogs.map((log, idx) => (
                      <tr key={log.id} className={`hover:bg-orange-50 transition-colors ${idx % 2 === 0 ? 'bg-gray-50' : ''}`}>
                        <td className="px-6 py-4 font-semibold text-orange-600">#{log.id}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            log.action === 'CREATE' ? 'bg-green-100 text-green-700' :
                            log.action === 'UPDATE' ? 'bg-blue-100 text-blue-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {log.action}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold">{log.entity}</td>
                        <td className="px-6 py-4 text-gray-600">{log.entityId}</td>
                        <td className="px-6 py-4 text-gray-600">{log.changedBy}</td>
                        <td className="px-6 py-4 text-gray-600 text-sm">
                          {new Date(log.timestamp).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 flex justify-between items-center rounded-t-2xl">
              <h3 className="text-2xl font-bold">
                {modalType === 'createEmployee' && 'Add New Employee'}
                {modalType === 'editEmployee' && 'Edit Employee'}
                {modalType === 'markAttendance' && 'Mark Attendance'}
                {modalType === 'processSalary' && 'Process Salary'}
              </h3>
              <button onClick={() => { setShowModal(false); resetEmployeeForm(); }} className="p-2 hover:bg-indigo-700 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {(modalType === 'createEmployee' || modalType === 'editEmployee') && (
                <form onSubmit={modalType === 'createEmployee' ? handleCreateEmployee : handleUpdateEmployee} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="First Name"
                      value={employeeForm.firstName}
                      onChange={(e) => setEmployeeForm({...employeeForm, firstName: e.target.value})}
                      className="px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={employeeForm.lastName}
                      onChange={(e) => setEmployeeForm({...employeeForm, lastName: e.target.value})}
                      className="px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                      required
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email"
                    value={employeeForm.email}
                    onChange={(e) => setEmployeeForm({...employeeForm, email: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={employeeForm.phone}
                    onChange={(e) => setEmployeeForm({...employeeForm, phone: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Position"
                    value={employeeForm.position}
                    onChange={(e) => setEmployeeForm({...employeeForm, position: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="number"
                      placeholder="Basic Salary"
                      value={employeeForm.basicSalary}
                      onChange={(e) => setEmployeeForm({...employeeForm, basicSalary: e.target.value})}
                      className="px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                      required
                    />
                    <input
                      type="date"
                      placeholder="Joining Date"
                      value={employeeForm.joiningDate}
                      onChange={(e) => setEmployeeForm({...employeeForm, joiningDate: e.target.value})}
                      className="px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                      required
                    />
                  </div>
                  <select
                    value={employeeForm.department.id}
                    onChange={(e) => setEmployeeForm({...employeeForm, department: { id: e.target.value }})}
                    className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    required
                  >
                    <option value="">Select Department</option>
                    <option value="1">IT</option>
                    <option value="2">HR</option>
                    <option value="3">Finance</option>
                    <option value="4">Operations</option>
                  </select>
                  <select
                    value={employeeForm.status}
                    onChange={(e) => setEmployeeForm({...employeeForm, status: e.target.value})}
                                        className="w-full px-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    required
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                    <option value="SUSPENDED">Suspended</option>
                  </select>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    {modalType === 'createEmployee' ? 'Add Employee' : 'Update Employee'}
                  </button>
                </form>
              )}

              {/* ========================================================= */}
              {/* MARK ATTENDANCE FORM                                     */}
              {/* ========================================================= */}
              {modalType === 'markAttendance' && (
                <form onSubmit={handleMarkAttendance} className="space-y-4">
                  <select
                    value={attendanceForm.employee.id}
                    onChange={(e) => setAttendanceForm({
                      ...attendanceForm,
                      employee: { id: e.target.value }
                    })}
                    className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={attendanceForm.attendanceDate}
                    onChange={(e) => setAttendanceForm({ ...attendanceForm, attendanceDate: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  />

                  <select
                    value={attendanceForm.status}
                    onChange={(e) => setAttendanceForm({ ...attendanceForm, status: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                    required
                  >
                    <option value="PRESENT">Present</option>
                    <option value="ABSENT">Absent</option>
                    <option value="HALF_DAY">Half Day</option>
                    <option value="LEAVE">Leave</option>
                  </select>

                  <textarea
                    placeholder="Remarks"
                    value={attendanceForm.remarks}
                    onChange={(e) => setAttendanceForm({ ...attendanceForm, remarks: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                  />

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Mark Attendance
                  </button>
                </form>
              )}

              {/* ========================================================= */}
              {/* PROCESS SALARY FORM                                       */}
              {/* ========================================================= */}
              {modalType === 'processSalary' && (
                <form onSubmit={handleProcessSalary} className="space-y-4">
                  <select
                    value={salaryForm.employee.id}
                    onChange={(e) => setSalaryForm({
                      ...salaryForm,
                      employee: { id: e.target.value }
                    })}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName}
                      </option>
                    ))}
                  </select>

                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="number"
                      placeholder="Month (1-12)"
                      value={salaryForm.month}
                      onChange={(e) => setSalaryForm({ ...salaryForm, month: e.target.value })}
                      className="px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                      required
                    />
                    <input
                      type="number"
                      placeholder="Year (e.g., 2024)"
                      value={salaryForm.year}
                      onChange={(e) => setSalaryForm({ ...salaryForm, year: e.target.value })}
                      className="px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                      required
                    />
                  </div>

                  <input
                    type="number"
                    placeholder="Basic Salary"
                    value={salaryForm.basicSalary}
                    onChange={(e) => setSalaryForm({ ...salaryForm, basicSalary: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                    required
                  />

                  <input
                    type="number"
                    placeholder="Allowance"
                    value={salaryForm.allowance}
                    onChange={(e) => setSalaryForm({ ...salaryForm, allowance: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                  />

                  <input
                    type="number"
                    placeholder="Deduction"
                    value={salaryForm.deduction}
                    onChange={(e) => setSalaryForm({ ...salaryForm, deduction: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:outline-none focus:border-purple-500"
                  />

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Process Salary
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeManagementSystem;
