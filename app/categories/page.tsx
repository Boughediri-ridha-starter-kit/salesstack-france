export default function CategoriesPage() {
  const cats = [
    { name: "Prospection B2B", slug: "prospection" },
    { name: "CRM et gestion commerciale", slug: "crm" },
    { name: "Enrichissement de données", slug: "enrichissement" },
    { name: "Automatisation des ventes & IA", slug: "automatisation" },
  ];

  return (
    <div>
      <h1 className="mb-6 text-4xl font-bold">Catégories</h1>
      <ul className="space-y-3">
        {cats.map((c) => (
          <li key={c.slug}>
            <a href={`/categories/${c.slug}`} className="text-lg text-blue-600 hover:underline">
              {c.name}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-slate-600">Les fiches détaillées et comparatifs seront ajoutés progressivement.</p>
    </div>
  );
}
