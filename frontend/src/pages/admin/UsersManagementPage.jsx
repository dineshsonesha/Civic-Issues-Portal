import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function UsersManagementPage() {
  const [users, setUsers] = useState([]);

  const load = () => {
    api.get("/admin/users").then((res) => setUsers(res.data)).catch(() => setUsers([]));
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    await api.patch(`/admin/users/${id}/role`, { role });
    load();
  };

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-semibold text-slate-800">Users Management</h1>
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-slate-200">
                <td className="p-4">{user.name}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">
                  <select value={user.role} onChange={(e) => changeRole(user.id, e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700">
                    {['citizen','worker','admin'].map((role) => <option key={role} value={role}>{role}</option>)}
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
