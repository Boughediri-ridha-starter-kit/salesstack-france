export default function SponsorsPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="mb-4 text-4xl font-bold">Devenez partenaire</h1>
      <p className="mb-8 text-lg text-slate-600">
        Augmentez votre visibilité auprès des décideurs B2B français en phase de recherche.
      </p>

      <div className="space-y-6">
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-2xl font-semibold">Partenaire fondateur</h2>
          <p className="mt-2 text-3xl font-bold text-blue-600">199 € <span className="text-base font-normal text-slate-500">pour 60 jours</span></p>
          <p className="mt-2 text-sm text-slate-600">Offre de lancement limitée.</p>
        </div>
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-2xl font-semibold">Sponsor de catégorie</h2>
          <p className="mt-2 text-3xl font-bold text-blue-600">299 € <span className="text-base font-normal text-slate-500">/ mois</span></p>
        </div>
        <div className="rounded-xl border bg-white p-6">
          <h2 className="text-2xl font-semibold">Partenaire principal</h2>
          <p className="mt-2 text-3xl font-bold text-blue-600">599 € <span className="text-base font-normal text-slate-500">/ mois</span></p>
        </div>
      </div>

      <p className="mt-8 text-sm text-slate-500">
        Les emplacements sponsorisés sont toujours clairement marqués « Sponsorisé ». Aucun classement indépendant ne peut être acheté.
      </p>
    </div>
  );
}
