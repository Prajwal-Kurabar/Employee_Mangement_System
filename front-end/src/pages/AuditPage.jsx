import AuditLogList from "../components/Audit/AuditLogList";

export default function AuditPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Audit Logs</h2>
      <AuditLogList />
    </div>
  );
}
