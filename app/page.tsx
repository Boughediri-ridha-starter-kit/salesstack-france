export default function Home() {
  const categories = [
    { name: "Prospection B2B", slug: "prospection", desc: "Trouver et contacter vos prospects" },
    { name: "CRM", slug: "crm", desc: "Gestion commerciale et relation client" },
    { name: "Enrichissement", slug: "enrichissement", desc: "Compléter vos données et contacts" },
    { name: "Automatisation & IA", slug: "automatisation", desc: "Séquences, intelligence et agents" },
  ];

  return (
    <div>
      <section className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
          Comparatifs indépendants<br />de logiciels B2B
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-slate-600">
          SalesStack France référence, compare et classe les outils destinés aux entreprises françaises.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <a
            key={c.slug}
            href={`/categories/${c.slug}`}
            className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="mb-2 text-xl font-semibold">{c.name}</h2>
            <p className="text-sm text-slate-600">{c.desc}</p>
          </a>
        ))}
      </div>

      <section className="mt-16 rounded-xl bg-amber-50 p-8 text-center">
        <h2 className="mb-2 text-2xl font-semibold">Emplacements sponsorisés</h2>
        <p className="mb-4 text-slate-700">
          Les emplacements sponsorisés sont clairement identifiés. Les classements restent indépendants.
        </p>
        <a
          href="/sponsors"
          className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          Devenir partenaire
        </a>
      </section>
    </div>
  );
}
