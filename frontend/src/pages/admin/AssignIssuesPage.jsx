import { useEffect, useState } from "react";
import { User, Star, Briefcase, MapPin, X, CheckCircle, AlertTriangle, ChevronRight, IndianRupee, Clock, Search } from "lucide-react";
import api from "../../api/axios";

// Helper to mock rich worker data based on minimal backend data
const getWorkerDetails = (worker) => {
  const hash = worker.id || 1;
  const specialties = ["Road Works", "Plumbing & Drainage", "Electrical", "Waste Management", "General Maintenance"];
  const rates = [450, 800, 1200, 500, 650];
  const ratings = [4.8, 4.2, 4.9, 3.8, 4.5];
  
  return {
    ...worker,
    specialty: specialties[hash % specialties.length],
    rate: rates[hash % rates.length],
    rating: ratings[hash % ratings.length],
    jobsCompleted: 10 + (hash * 7),
    avatarColor: `hsl(${(hash * 137) % 360}, 70%, 40%)`
  };
};

export default function AssignIssuesPage() {
  const [issues, setIssues] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [assigning, setAssigning] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    Promise.all([
      api.get("/issues/admin/all").then((res) => setIssues(res.data.filter(i => i.status !== "resolved" && i.status !== "rejected"))),
      api.get("/admin/users").then((res) => {
        const rawWorkers = res.data.filter((u) => ["worker", "admin"].includes(u.role));
        setWorkers(rawWorkers.map(getWorkerDetails));
      })
    ]).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleAssign = async (workerId) => {
    if (!selectedIssue || !workerId) return;
    setAssigning(true);
    try {
      await api.patch(`/issues/${selectedIssue.id}/assign`, { worker_id: Number(workerId) });
      setSelectedIssue(null);
      load();
    } catch (err) {
      console.error(err);
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 relative">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Assign Workers</h1>
          <p className="text-sm text-slate-500 mt-1">Dispatch vetted professionals to resolve civic issues.</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold border border-blue-100 hidden sm:block">
          {issues.length} {issues.length === 1 ? 'Issue' : 'Issues'} Pending
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm animate-pulse h-96"></div>
      ) : issues.length === 0 ? (
        <div className="card-gov p-16 text-center border-dashed">
          <CheckCircle size={48} className="mx-auto text-green-400 mb-4" />
          <p className="text-slate-800 font-bold text-lg">All caught up!</p>
          <p className="text-slate-500 text-sm mt-1">There are no pending issues requiring worker assignment.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  <th className="px-6 py-4">Issue ID</th>
                  <th className="px-6 py-4">Details</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Current Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {issues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 align-top">
                      <span className="font-mono text-slate-500 font-medium tracking-tight">#{issue.id}</span>
                    </td>
                    <td className="px-6 py-4 align-top max-w-xs">
                      <p className="font-bold text-slate-800 line-clamp-1 mb-1">{issue.title}</p>
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-slate-100 text-slate-600 border border-slate-200">
                        {issue.category?.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-top">
                      {issue.location ? (
                        <div className="flex items-start gap-1.5 text-slate-600 line-clamp-2 max-w-[200px] text-xs">
                          <MapPin size={14} className="text-slate-400 shrink-0 mt-0.5" />
                          <span title={issue.location}>{issue.location}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs italic">Not specified</span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top">
                      {issue.severity === "critical" ? (
                        <span className="inline-flex items-center gap-1 text-red-700 bg-red-50 px-2 py-1 rounded border border-red-100 text-xs font-bold uppercase">
                          <AlertTriangle size={12} /> Critical
                        </span>
                      ) : (
                        <span className="text-slate-600 text-xs font-medium uppercase">{issue.severity}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-center gap-2">
                        {issue.assignee_name ? (
                          <>
                            <div className="w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                            <div>
                              <p className="text-xs font-semibold text-slate-800">{issue.assignee_name}</p>
                              <p className="text-[10px] text-slate-500 uppercase">Assigned</p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                            <span className="text-xs font-medium text-amber-700">Unassigned</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top text-right">
                      <button
                        onClick={() => setSelectedIssue(issue)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold border border-blue-200 transition-colors shadow-sm whitespace-nowrap"
                      >
                        {issue.assignee_name ? "Reassign" : "Find Worker"}
                        <Search size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Worker Selection Modal */}
      {selectedIssue && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Briefcase size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 leading-tight">Match Professional</h2>
                  <p className="text-xs text-slate-500 leading-tight block">Assigning worker for Issue #{selectedIssue.id}: {selectedIssue.title}</p>
                </div>
              </div>
              <button 
                onClick={() => !assigning && setSelectedIssue(null)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto bg-slate-100 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {workers.map((worker) => (
                  <div key={worker.id} className="relative bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-md transition-all flex flex-col group">
                    <div className="flex items-start gap-4 mb-4">
                      <div 
                        className="w-14 h-14 rounded-xl flex shrink-0 items-center justify-center text-white font-bold text-xl shadow-inner"
                        style={{ backgroundColor: worker.avatarColor }}
                      >
                        {worker.name[0]?.toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-slate-900 leading-tight truncate">{worker.name}</h3>
                        <p className="text-sm font-medium text-blue-700 truncate">{worker.specialty}</p>
                        <div className="flex gap-3 mt-1.5">
                          <span className="flex items-center text-xs text-slate-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                            <Star size={11} className="fill-amber-400 text-amber-400 mr-1" />
                            <strong className="text-amber-700">{worker.rating}</strong>
                          </span>
                          <span className="flex items-center text-xs text-slate-600">
                            <CheckCircle size={11} className="text-green-500 mr-1" />
                            {worker.jobsCompleted} jobs
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="border border-slate-100 rounded-lg bg-slate-50 p-3 mb-4 flex items-center justify-between">
                      <p className="text-xs text-slate-500 font-medium tracking-wide uppercase">Contract Rate</p>
                      <p className="text-sm font-bold text-slate-900 flex items-center">
                        <IndianRupee size={14} className="mr-0.5" />{worker.rate}
                        <span className="font-normal text-slate-500 text-xs ml-1">/ hour</span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleAssign(worker.id)}
                      disabled={assigning}
                      className="mt-auto w-full py-2.5 rounded-lg font-bold text-sm bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group-hover:bg-blue-600 group-hover:text-white"
                    >
                      {assigning ? "Assigning..." : "Assign Worker"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
