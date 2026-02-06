import { useNavigate } from "react-router-dom";
import {
  Pill,
  Phone,
  UtensilsCrossed,
  ShieldAlert,
  Wallet,
  Home,
} from "lucide-react";

import AppShell from "../components/AppShell";
import PageShell from "../components/PageShell";
import BigIconCard from "../components/BigIconCard";

const cards = [
  { id: "/meds", title: "Médicaments", icon: Pill, color: "#DC2626" },
  { id: "/phone", title: "Téléphone", icon: Phone, color: "#16A34A" },
  { id: "/alimentation", title: "Alimentation", icon: UtensilsCrossed, color: "#EA580C" },
  { id: "/menage", title: "Ménage", icon: Home, color: "#2563EB" },
  { id: "/budget", title: "Budget", icon: Wallet, color: "#7C3AED", showEuro: true as const },
  { id: "/prevention", title: "Prévention", icon: ShieldAlert, color: "#CA8A04" },
];

export default function Dashboard() {
  const nav = useNavigate();

  return (
    <AppShell showTopBar>
      <PageShell title="Paramétrage" backTo="/portal">
        <p className="text-slate-500 dark:text-slate-300">
          Configurez les rubriques principales.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
          {cards.map((c) => (
            <BigIconCard
              key={c.id}
              title={c.title}
              Icon={c.icon}
              color={c.color}
              showEuro={(c as any).showEuro}
              onClick={() => nav(c.id)}
            />
          ))}
        </div>

        <div className="mt-6">
          <button
            onClick={() => nav("/profile")}
            className="w-full sm:w-auto rounded-2xl px-6 py-4 bg-white dark:bg-slate-950
                       border border-slate-200 dark:border-slate-800
                       hover:bg-slate-50 dark:hover:bg-slate-800
                       text-slate-900 dark:text-white font-semibold"
          >
            👤 Modifier mon profil
          </button>
        </div>
      </PageShell>
    </AppShell>
  );
}
