import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ReportsInsightsPage() {
  const [data, setData] = useState({ summary: { average_rating: 0, total_reviews: 0 }, by_star: [], top_issues: [] });

  useEffect(() => {
    api.get("/admin/reports/ratings").then((res) => setData(res.data)).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">Reports & Insights</h1>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">Average Rating</p><p className="text-xl font-medium text-slate-800">{data.summary.average_rating}</p></div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"><p className="text-xs text-slate-500">Total Reviews</p><p className="text-xl font-medium text-slate-800">{data.summary.total_reviews}</p></div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-xl font-medium text-slate-800">Top Rated Issues</h2>
        <div className="mt-4 flex flex-col gap-4">
          {data.top_issues.map((issue) => (
            <div key={issue.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              #{issue.id} {issue.title} • {issue.avg_rating} ★ ({issue.reviews})
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
