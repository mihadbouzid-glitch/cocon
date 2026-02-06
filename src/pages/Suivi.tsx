import { useNavigate } from "react-router-dom";
import { Pill, Home, UtensilsCrossed, ShieldAlert } from "lucide-react";

import AppShell from "../components/AppShell";
import PageShell from "../components/PageShell";
import BigIconCard from "../components/BigIconCard";

const cards = [
  { id: "/meds", title: "Médicaments", icon: Pill, color: "#DC2626" },
  { id: "/menage", title: "Ménage", icon: Home, color: "#2563EB" },
  { id: "/alimentation", title: "Alimentation", icon: UtensilsCrossed, color: "#EA580C" },
  { id: "/prevention", title: "Prévention", icon: ShieldAlert, color: "#CA8A04" },
];

export default function Suivi() {
  const nav = useNavigate();

  return (
    <AppShell showTopBar>
      <PageShell title="Suivi" backTo="/portal">
        <p className="text-slate-500 dark:text-slate-300">
          Suivez les activités du quotidien.
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
          {cards.map((c) => (
            <BigIconCard
              key={c.id}
              title={c.title}
              Icon={c.icon}
              color={c.color}
              onClick={() => nav(c.id)}
            />
          ))}
        </div>
      </PageShell>
    </AppShell>
  );
}
