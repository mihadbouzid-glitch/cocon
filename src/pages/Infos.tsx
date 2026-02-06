import { useNavigate } from "react-router-dom";
import { UtensilsCrossed, Wallet } from "lucide-react";

import AppShell from "../components/AppShell";
import PageShell from "../components/PageShell";
import BigIconCard from "../components/BigIconCard";

const cards = [
  { id: "/alimentation", title: "Alimentation", icon: UtensilsCrossed, color: "#EA580C" },
  { id: "/budget", title: "Budget", icon: Wallet, color: "#7C3AED", showEuro: true as const },
];

export default function Infos() {
  const nav = useNavigate();

  return (
    <AppShell showTopBar>
      <PageShell title="Informations" backTo="/portal">
        <p className="text-slate-500 dark:text-slate-300">
          Conseils et informations utiles.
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
      </PageShell>
    </AppShell>
  );
}
