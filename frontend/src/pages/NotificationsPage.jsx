import { useEffect, useMemo, useState } from "react";
import { Bell, FileText, Megaphone } from "lucide-react";
import api from "../api/axios";

export default function NotificationsPage() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get("/issues/public", { params: { sort_by: "newest" } });
      setIssues(Array.isArray(res.data) ? res.data : []);
    } catch {
      setIssues([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  const workUpdates = useMemo(() => {
    return issues
      .filter((item) => item.status === "in_progress" || item.status === "resolved")
      .slice(0, 8)
      .map((item) => ({
        id: item.id,
        title: item.title,
        status: item.status,
        category: item.category,
        updated_at: item.updated_at || item.created_at,
        message:
          item.status === "resolved"
            ? "Work completed by municipal team."
            : "Work in progress by municipal team.",
      }));
  }, [issues]);

  const blogs = [
    {
      id: "blog-1",
      title: "How to report a civic issue effectively",
      summary: "Use clear title, exact location pin, and photo evidence for faster resolution.",
      date: "Community Guide",
    },
    {
      id: "blog-2",
      title: "Road safety checklist for citizens",
      summary: "Avoid blocked roads, report dangerous potholes as high or critical severity.",
      date: "Safety Bulletin",
    },
    {
      id: "blog-3",
      title: "Monsoon drainage preparedness",
      summary: "Report clogged drains early to prevent flooding in high-risk zones.",
      date: "Seasonal Advisory",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Public Updates</h1>
        <p className="mt-2 text-base text-slate-600">Live updates on issue work and civic awareness posts.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Megaphone className="h-4 w-4 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-800">Admin Work Updates</h2>
          </div>
          {loading ? (
            <p className="text-sm text-slate-500">Loading updates...</p>
          ) : workUpdates.length === 0 ? (
            <p className="text-sm text-slate-500">No active updates available right now.</p>
          ) : (
            <div className="space-y-3">
              {workUpdates.map((item) => (
                <article key={item.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.message}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-blue-700">#{item.id}</span>
                    <span className="rounded-full bg-slate-200 px-2 py-1 text-slate-700 capitalize">{item.category?.replace(/_/g, " ")}</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-emerald-700 capitalize">{item.status?.replace(/_/g, " ")}</span>
                    <span className="text-slate-500">{new Date(item.updated_at).toLocaleString()}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-800">Blogs & Community Notes</h2>
          </div>
          <div className="space-y-3">
            {blogs.map((blog) => (
              <article key={blog.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-sm font-semibold text-slate-800">{blog.title}</p>
                <p className="mt-1 text-sm text-slate-600">{blog.summary}</p>
                <div className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500">
                  <Bell className="h-3.5 w-3.5" />
                  {blog.date}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
