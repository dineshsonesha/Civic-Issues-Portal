import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar is fixed, so we leave 16rem (256px) width space on the left */}
      <AdminSidebar />
      <div className="flex flex-1 flex-col pl-64">
        {/* Seamless Header tightly bounding to the sidebar */}
        <header className="h-20 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-8 sticky top-0 z-30 shrink-0 relative">
          {/* Subtle connecting hack to bridge the visual gap if zooming */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-slate-200 -ml-[1px]"></div>
          
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">Admin Control Panel</h2>
          
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block w-72">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
              <input
                type="text"
                placeholder="Search issues, users..."
                className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg bg-slate-50/50 text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900/50 transition-all font-medium"
              />
            </div>
            {/* Notification Bell */}
            <button className="relative p-2 text-slate-400 hover:text-blue-900 hover:bg-slate-100 rounded-full transition-colors group">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500 border-2 border-white group-hover:border-slate-100 transition-colors"></span>
              </span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-8">
          <div className="mx-auto max-w-7xl animate-fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
