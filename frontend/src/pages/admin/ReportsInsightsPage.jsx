import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Star, MessageSquare, TrendingUp, Award } from "lucide-react";
import api from "../../api/axios";

export default function ReportsInsightsPage() {
  const [data, setData] = useState({ summary: { average_rating: 0, total_reviews: 0 }, by_star: [], top_issues: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/reports/ratings").then((res) => {
      setData(res.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  // Format array for chart, ensuring 1-5 stars exist
  const chartData = [1, 2, 3, 4, 5].map(star => {
    const found = data.by_star?.find(s => Number(s.rating) === star);
    return { name: `${star} Star`, count: found ? found.count : 0 };
  }).reverse(); // 5 to 1

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Reports & Insights</h1>
        <p className="text-sm text-slate-500 mt-1">Analyze resolution quality and citizen feedback.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* KPI Cards */}
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="card-gov p-6 bg-gradient-to-br from-blue-900 to-blue-800 text-white border-0">
              <div className="flex items-center gap-3 mb-2 text-blue-200">
                <Star size={18} className="fill-blue-200" />
                <h3 className="font-semibold text-sm uppercase tracking-wider">Avg Rating</h3>
              </div>
              <p className="text-4xl font-black">{Number(data.summary.average_rating || 0).toFixed(1)}</p>
            </div>
            <div className="card-gov p-6 bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-0">
              <div className="flex items-center gap-3 mb-2 text-indigo-100">
                <MessageSquare size={18} />
                <h3 className="font-semibold text-sm uppercase tracking-wider">Total Reviews</h3>
              </div>
              <p className="text-4xl font-black">{data.summary.total_reviews}</p>
            </div>
          </div>

          <div className="card-gov p-6 flex-1">
            <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-600" />
              Rating Distribution
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Bar dataKey="count" fill="#eab308" radius={[0, 4, 4, 0]} barSize={24} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Issues List */}
        <div className="card-gov p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Award size={18} className="text-amber-500" />
            Top Rated Resolutions
          </h2>
          
          <div className="flex flex-col gap-4">
            {data.top_issues?.length > 0 ? data.top_issues.map((issue, idx) => (
              <div key={issue.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-sm transition-all flex items-start gap-4 group">
                <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">
                  #{idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 leading-snug line-clamp-2 group-hover:text-blue-700 transition-colors">
                    {issue.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                      {Number(issue.avg_rating).toFixed(1)} <Star size={10} className="fill-amber-500 ml-1" />
                    </span>
                    <span className="text-xs text-slate-500">
                      {issue.reviews} {issue.reviews === 1 ? 'review' : 'reviews'}
                    </span>
                    <span className="text-xs text-slate-400 border-l border-slate-200 pl-3">
                      Issue #{issue.id}
                    </span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="py-12 text-center text-slate-500 border-2 border-dashed border-slate-200 rounded-xl">
                Not enough resolution reviews yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
