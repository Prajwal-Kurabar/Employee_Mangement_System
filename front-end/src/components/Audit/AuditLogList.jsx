import { useEffect, useState } from "react";
import { auditService } from "../../services/employeeService";
import Button from "../Common/Button";
import ErrorMessage from "../Common/ErrorMessage";
import Loading from "../Common/Loading";

export default function AuditLogList() {
  const [logs, setLogs] = useState([]);
  const [filters, setFilters] = useState({ entity: "", entityId: "" });
  const [expanded, setExpanded] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const entities = ["EMPLOYEE", "ATTENDANCE", "SALARY", "DEPARTMENT"];

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await auditService.getAllAuditLogs();
      setLogs(res.data || []);
    } catch {
      setError("Failed to load audit logs");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    if (!filters.entity || !filters.entityId) {
      setError("Entity and ID are required");
      return;
    }
    try {
      setError("");
      setLoading(true);
      const res = await auditService.getAuditLogsByEntity(
        filters.entity,
        filters.entityId
      );
      setLogs(res.data || []);
    } catch {
      setError("Failed to load filtered logs");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((f) => ({ ...f, [name]: value }));
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-semibold mb-3">Audit Logs</h3>
      <ErrorMessage message={error} />
      <div className="flex flex-wrap gap-2 mb-4">
        <select
          name="entity"
          value={filters.entity}
          onChange={handleChange}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        >
          <option value="">Entity</option>
          {entities.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="entityId"
          value={filters.entityId}
          onChange={handleChange}
          placeholder="Entity ID"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm"
        />
        <Button onClick={handleFilter}>Search</Button>
        <Button type="secondary" onClick={loadAll}>
          Reset
        </Button>
      </div>

      <Loading isVisible={loading} />

      <div className="overflow-x-auto">
        <table className="text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th>ID</th>
              <th>Action</th>
              <th>Entity</th>
              <th>Entity ID</th>
              <th>Changed By</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && !loading && (
              <tr>
                <td colSpan={6} className="py-3 text-center text-xs">
                  No audit logs
                </td>
              </tr>
            )}
            {logs.map((log) => (
              <>
                <tr
                  key={log.id}
                  className="border-t cursor-pointer hover:bg-gray-50"
                  onClick={() =>
                    setExpanded((id) => (id === log.id ? null : log.id))
                  }
                >
                  <td>{log.id}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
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
                  <td>{log.entity}</td>
                  <td>{log.entityId}</td>
                  <td>{log.changedBy}</td>
                  <td>{log.timestamp}</td>
                </tr>
                {expanded === log.id && (
                  <tr>
                    <td colSpan={6} className="bg-gray-50 text-xs p-3">
                      <strong>Changes:</strong> {log.changes || "N/A"}
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
