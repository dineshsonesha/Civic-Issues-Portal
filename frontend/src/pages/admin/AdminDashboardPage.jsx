import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminDashboardPage() {
  const [data, setData] = useState({ totals: { issues: 0, users: 0, escalated: 0 }, by_status: {} });

  useEffect(() => {
    api.get("/admin/dashboard").then((res) => setData(res.data)).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">Total Issues</p><p className="text-xl font-medium text-slate-800">{data.totals.issues}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">Total Users</p><p className="text-xl font-medium text-slate-800">{data.totals.users}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">Escalated</p><p className="text-xl font-medium text-slate-800">{data.totals.escalated}</p></div>
      </div>
    </div>
  );
}
