import { useEffect, useState } from "react";
import { Plus, ShieldAlert, UserCheck, HardHat, Mail, Lock, User, X } from "lucide-react";
import api from "../../api/axios";
import Swal from "sweetalert2";

export default function UsersManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  // New Worker State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);

  const load = () => {
    setLoading(true);
    api.get("/admin/users")
      .then((res) => setUsers(res.data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    try {
      await api.patch(`/admin/users/${id}/role`, { role });
      load();
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Role updated successfully',
        showConfirmButton: false,
        timer: 2000
      });
    } catch {
      Swal.fire({ icon: 'error', title: 'Update Failed' });
    }
  };

  const handleCreateWorker = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) return;
    setCreating(true);
    try {
      // 1. Register user
      const res = await api.post("/auth/register-local", { name, email, password });
      const newUserId = res.data.user_id;
      
      // 2. Promote to worker
      await api.patch(`/admin/users/${newUserId}/role`, { role: "worker" });
      
      Swal.fire({
        icon: 'success',
        title: 'Professional Added',
        text: 'The worker account has been created successfully.',
        confirmButtonColor: '#2563eb'
      });
      
      setShowModal(false);
      setName(""); setEmail(""); setPassword("");
      load();
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Creation Failed',
        text: err.response?.data?.error || 'Could not create worker.'
      });
    } finally {
      setCreating(false);
    }
  };

  const getRoleBadge = (role) => {
    switch(role) {
      case 'admin': return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200"><ShieldAlert size={12}/> Admin</span>;
      case 'worker': return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 border border-blue-200"><HardHat size={12}/> Worker</span>;
      default: return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200"><UserCheck size={12}/> Citizen</span>;
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage citizens, assign municipal professionals, and control platform access.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn-gov-primary flex items-center gap-2 px-5 py-2.5 shadow-sm"
        >
          <Plus size={18} /> Add Professional
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                <th className="px-6 py-4">User Details</th>
                <th className="px-6 py-4">Account Type</th>
                <th className="px-6 py-4 text-right">Access Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loading ? (
                <tr><td colSpan="3" className="p-8"><div className="skeleton h-20 w-full rounded-xl" /></td></tr>
              ) : users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-lg border border-slate-200 shadow-sm">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getRoleBadge(u.role)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <select 
                      value={u.role} 
                      onChange={(e) => changeRole(u.id, e.target.value)} 
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="citizen">CITIZEN</option>
                      <option value="worker">WORKER</option>
                      <option value="admin">ADMIN</option>
                    </select>
                  </td>
                </tr>
              ))}
              {users.length === 0 && !loading && (
                <tr><td colSpan="3" className="text-center py-10 text-slate-500">No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Worker Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up">
            <div className="bg-blue-900 px-6 py-4 flex items-center justify-between">
              <h2 className="text-white font-bold text-lg flex items-center gap-2"><HardHat size={20} className="text-amber-400" /> Register Professional</h2>
              <button onClick={() => !creating && setShowModal(false)} className="text-blue-200 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateWorker} className="p-6">
              <p className="text-sm text-slate-500 mb-6 font-medium">Create a dedicated municipal worker account to assign directly to civic issues.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Full Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input required type="text" value={name} onChange={e => setName(e.target.value)} className="gov-input pl-9 w-full" placeholder="e.g. Ramesh Kumar" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Government Email</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className="gov-input pl-9 w-full" placeholder="worker@civic.gov.in" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">Temporary Password</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input required type="password" minLength={6} value={password} onChange={e => setPassword(e.target.value)} className="gov-input pl-9 w-full" placeholder="••••••••" />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Must be at least 6 characters.</p>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg flex-1 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={creating} className="px-4 py-2.5 font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg flex-[2] transition-colors disabled:opacity-50">
                  {creating ? "Registering..." : "Create Worker"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
