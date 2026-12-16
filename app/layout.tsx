import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesStack France – Comparatifs logiciels B2B",
  description: "Annuaire indépendant de comparatifs de logiciels B2B pour les entreprises françaises. Prospection, CRM, enrichissement, automatisation et IA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="/" className="text-xl font-bold tracking-tight">
              SalesStack <span className="text-blue-600">France</span>
            </a>
            <nav className="flex gap-6 text-sm font-medium">
              <a href="/categories" className="hover:text-blue-600">Catégories</a>
              <a href="/sponsors" className="hover:text-blue-600">Devenir sponsor</a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
          SalesStack France — Annuaire indépendant — Décembre 2026
        </footer>
      </body>
    </html>
  );
}
