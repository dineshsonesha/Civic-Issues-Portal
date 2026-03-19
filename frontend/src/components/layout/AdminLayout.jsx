import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex flex-1 flex-col">
          <div className="border-b border-neutral-200 bg-white px-8 py-4 shadow-sm">
            <h2 className="text-lg font-semibold text-neutral-900">Admin Control Panel</h2>
          </div>
          <main className="flex-1 p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
