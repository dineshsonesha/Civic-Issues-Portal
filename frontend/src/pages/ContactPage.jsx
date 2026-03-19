export default function ContactPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Contact</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Reach out for support, escalation help, and portal assistance.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-800">Support Email</h2>
          <p className="mt-2 text-sm text-slate-600">support@civic.gov</p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-800">Emergency Escalation</h2>
          <p className="mt-2 text-sm text-slate-600">Use Admin dashboard escalation queue for critical incidents.</p>
        </article>
      </section>
    </div>
  );
}
