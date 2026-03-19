export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">About Civic Grievance Portal</h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600">
          This platform enables transparent and accountable issue resolution between citizens and municipal teams.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-800">Transparent Tracking</h2>
          <p className="mt-2 text-sm text-slate-600">Citizens can track issue lifecycle from report to resolution.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-800">Faster Resolution</h2>
          <p className="mt-2 text-sm text-slate-600">Severity and location-based workflow helps teams prioritize quickly.</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-800">Community Trust</h2>
          <p className="mt-2 text-sm text-slate-600">Public updates and feedback loops improve civic accountability.</p>
        </article>
      </section>
    </div>
  );
}
