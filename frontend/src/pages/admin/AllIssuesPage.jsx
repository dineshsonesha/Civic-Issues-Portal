import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AllIssuesPage() {
  const [issues, setIssues] = useState([]);

  const load = () => {
    api.get("/issues/admin/all").then((res) => setIssues(res.data)).catch(() => setIssues([]));
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/issues/${id}/status`, { status });
    load();
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">All Issues</h1>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="p-4">Title</th><th className="p-4">Status</th><th className="p-4">Assign</th>
            </tr>
          </thead>
          <tbody>
            {issues.map((issue) => (
              <tr key={issue.id} className="border-t border-slate-200">
                <td className="p-4">{issue.title}</td>
                <td className="p-4">{issue.status}</td>
                <td className="p-4">
                  <select
                    value={issue.status}
                    onChange={(e) => updateStatus(issue.id, e.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
                  >
                    {['pending','in_progress','resolved','rejected'].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
