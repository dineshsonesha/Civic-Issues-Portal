import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ComplaintEscalationPage() {
  const [issues, setIssues] = useState([]);
  const [reasonMap, setReasonMap] = useState({});

  const load = () => {
    api.get("/issues/admin/all").then((res) => setIssues(res.data)).catch(() => setIssues([]));
  };

  useEffect(() => {
    load();
  }, []);

  const escalate = async (id) => {
    await api.post(`/issues/${id}/escalate`, { reason: reasonMap[id] || "Escalated by admin" });
    load();
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">Complaint Escalation</h1>
      <div className="grid grid-cols-1 gap-4">
        {issues.map((issue) => (
          <div key={issue.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-slate-800">{issue.title}</p>
                <p className="text-xs text-slate-500">Escalated: {issue.escalated ? "Yes" : "No"}</p>
              </div>
              <div className="flex gap-4">
                <input
                  value={reasonMap[issue.id] || ""}
                  onChange={(e) => setReasonMap((m) => ({ ...m, [issue.id]: e.target.value }))}
                  placeholder="Escalation reason"
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
                />
                <button onClick={() => escalate(issue.id)} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-amber-600">
                  Escalate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
