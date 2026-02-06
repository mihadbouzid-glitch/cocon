import { useNavigate } from "react-router-dom";
import { Settings, Activity, Info } from "lucide-react";
import AppShell from "../components/AppShell";
import BigIconCard from "../components/BigIconCard";
import { loadProfile } from "../lib/storage";

export default function Portal() {
  const nav = useNavigate();
  const profile = loadProfile();
  const firstName = profile?.firstName || "Utilisateur";

  const entries = [
    { id: "/dashboard", title: "Paramétrage", icon: Settings, color: "#2563EB" },
    { id: "/suivi", title: "Suivi", icon: Activity, color: "#16A34A" },
    { id: "/infos", title: "Informations", icon: Info, color: "#7C3AED" },
  ];

  return (
    <AppShell showTopBar>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 pb-24">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Bonjour, {firstName}
        </h1>

        <p className="text-slate-500 dark:text-slate-300 mt-2">
          Choisissez un espace.
        </p>

        <div className="mt-6 rounded-3xl bg-white/70 dark:bg-slate-900/60 backdrop-blur border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {entries.map((e) => (
              <BigIconCard
                key={e.id}
                title={e.title}
                Icon={e.icon}
                color={e.color}
                onClick={() => nav(e.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
