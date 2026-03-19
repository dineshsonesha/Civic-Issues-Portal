import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AssignIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [workers, setWorkers] = useState([]);

  const load = () => {
    api.get("/issues/admin/all").then((res) => setIssues(res.data)).catch(() => setIssues([]));
    api.get("/admin/users").then((res) => setWorkers(res.data.filter((u) => ["worker", "admin"].includes(u.role)))).catch(() => setWorkers([]));
  };

  useEffect(() => {
    load();
  }, []);

  const assign = async (issueId, workerId) => {
    if (!workerId) return;
    await api.patch(`/issues/${issueId}/assign`, { worker_id: Number(workerId) });
    load();
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">Assign Issues</h1>
      <div className="grid grid-cols-1 gap-4">
        {issues.map((issue) => (
          <div key={issue.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-800">{issue.title}</p>
                <p className="text-xs text-slate-500">Current assignee: {issue.assignee_name || "Unassigned"}</p>
              </div>
              <select
                onChange={(e) => assign(issue.id, e.target.value)}
                defaultValue=""
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
              >
                <option value="">Select worker</option>
                {workers.map((w) => (
                  <option key={w.id} value={w.id}>{w.name} ({w.role})</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
