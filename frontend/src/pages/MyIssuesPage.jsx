import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function MyIssuesPage() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get("/issues/my").then((res) => setIssues(res.data)).catch(() => setIssues([]));
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">My Issues</h1>
        <p className="mt-2 text-base text-slate-600">Track all issues reported by your account.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {issues.map((issue) => (
          <div key={issue.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-slate-800">{issue.title}</h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize text-slate-700">{issue.status.replace(/_/g, " ")}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{issue.description}</p>
            <div className="mt-4">
              <Link to={`/issue/${issue.id}`} className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800">
                Open Issue
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
