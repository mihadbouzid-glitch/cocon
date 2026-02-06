import { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import PageShell from "../components/PageShell";
import { loadMeds, saveMeds, type Med } from "../lib/medsStorage";
import {
  notify,
  requestNotificationPermission,
  speak,
  canNotify,
} from "../lib/notifications";

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function parseTimes(text: string): string[] {
  // "08:00, 12:30, 20:00"
  return text
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => {
      const m = t.match(/^(\d{1,2}):(\d{2})$/);
      if (!m) return "";
      const hh = String(Math.min(23, Math.max(0, Number(m[1])))).padStart(2, "0");
      const mm = String(Math.min(59, Math.max(0, Number(m[2])))).padStart(2, "0");
      return `${hh}:${mm}`;
    })
    .filter(Boolean);
}

export default function Meds() {
  const [meds, setMeds] = useState<Med[]>(() => loadMeds());

  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [timesText, setTimesText] = useState("08:00, 20:00");

  useEffect(() => {
    saveMeds(meds);
  }, [meds]);

  // ✅ Rappels : on check toutes les 20s (démo).
  // Ensuite on passera à 60s et/ou à un backend + push.
  useEffect(() => {
    const tick = () => {
      if (!canNotify()) return;

      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const current = `${hh}:${mm}`;
      const dayKey = now.toDateString();

      meds.forEach((m) => {
        if (!m.active) return;
        if (!m.times.includes(current)) return;

        const tag = `med-${m.id}-${current}-${dayKey}`;

        notify("💊 Rappel médicament", `${m.name} — ${m.dose}`, tag);

        // TTS : fonctionne si app ouverte
        speak(`Rappel. Prenez ${m.name}. ${m.dose}.`);
      });
    };

    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, [meds]);

  const askPerm = async () => {
    const ok = await requestNotificationPermission();
    if (!ok) {
      alert("Autorisation notifications refusée. Activez-la dans les réglages du navigateur.");
    }
  };

  const testNotif = () => {
    notify("💊 Rappel médicament", "Test : Prenez votre médicament.", "test-med");
    speak("Test. Rappel médicament.");
  };

  const addMed = () => {
    const times = parseTimes(timesText);

    if (!name.trim()) {
      alert("Nom du médicament requis.");
      return;
    }
    if (!dose.trim()) {
      alert("Dose requise (ex: 1 comprimé).");
      return;
    }
    if (!times.length) {
      alert("Ajoutez au moins une heure au format 08:00.");
      return;
    }

    const med: Med = {
      id: uid(),
      name: name.trim(),
      dose: dose.trim(),
      times,
      active: true,
    };

    setMeds((p) => [med, ...p]);
    setName("");
    setDose("");
    setTimesText("08:00, 20:00");
  };

  const toggleActive = (id: string) => {
    setMeds((p) => p.map((m) => (m.id === id ? { ...m, active: !m.active } : m)));
  };

  const removeMed = (id: string) => {
    if (!confirm("Supprimer ce médicament ?")) return;
    setMeds((p) => p.filter((m) => m.id !== id));
  };

  return (
    <AppShell showTopBar>
      <PageShell title="Médicaments" backTo="/dashboard">
        <div className="grid gap-4">
          {/* Notifs */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Rappels & notifications
                </p>
                <p className="text-slate-500 dark:text-slate-300 text-sm">
                  Autorisez les notifications pour recevoir les rappels.
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={askPerm}
                  className="rounded-2xl px-4 py-3 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 font-semibold"
                >
                  Activer
                </button>

                <button
                  onClick={testNotif}
                  className="rounded-2xl px-4 py-3 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold"
                >
                  Tester
                </button>
              </div>
            </div>
          </div>

          {/* Ajout */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
            <p className="font-semibold text-slate-900 dark:text-white">
              Ajouter un médicament
            </p>

            <div className="mt-3 grid gap-3">
              <input
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
                placeholder="Nom (ex : Doliprane)"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
                placeholder="Dose (ex : 1 comprimé)"
                value={dose}
                onChange={(e) => setDose(e.target.value)}
              />

              <input
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
                placeholder="Heures (ex : 08:00, 20:00)"
                value={timesText}
                onChange={(e) => setTimesText(e.target.value)}
              />

              <button
                onClick={addMed}
                className="rounded-2xl px-6 py-4 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 font-semibold"
              >
                Ajouter
              </button>
            </div>
          </div>

          {/* Liste */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
            <p className="font-semibold text-slate-900 dark:text-white">
              Mes médicaments
            </p>

            {meds.length === 0 ? (
              <p className="mt-2 text-slate-500 dark:text-slate-300">
                Aucun médicament enregistré.
              </p>
            ) : (
              <div className="mt-3 grid gap-3">
                {meds.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-slate-900 dark:text-white font-bold text-lg">
                          {m.name}
                        </p>
                        <p className="text-slate-500 dark:text-slate-300">
                          {m.dose}
                        </p>
                        <p className="text-slate-500 dark:text-slate-300 text-sm mt-1">
                          Heures :{" "}
                          <span className="font-semibold">
                            {m.times.join(", ")}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => toggleActive(m.id)}
                          className={`rounded-2xl px-4 py-2 font-semibold border ${
                            m.active
                              ? "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900 text-green-700 dark:text-green-300"
                              : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          {m.active ? "Actif" : "Inactif"}
                        </button>

                        <button
                          onClick={() => removeMed(m.id)}
                          className="rounded-2xl px-4 py-2 font-semibold bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageShell>
    </AppShell>
  );
}
