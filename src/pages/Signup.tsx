import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import PageShell from "../components/PageShell";
import { loadProfile, saveProfile, type UserProfile } from "../lib/storage";

export default function Signup() {
  const nav = useNavigate();

  const [form, setForm] = useState<UserProfile>({
    firstName: "",
    lastName: "",
    birthDate: "",
    address: "",
    weightKg: "",
    antecedents: "",
    allergies: "",
    emergency1: "",
    emergency2: "",
    prescriptionFileName: "",
    prescriptionDataUrl: "",
  });

  useEffect(() => {
    const existing = loadProfile();
    if (existing) setForm((p) => ({ ...p, ...existing }));
  }, []);

  const set = (k: keyof UserProfile, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const onFile = async (file: File | null) => {
    if (!file) return;
    set("prescriptionFileName", file.name);
    set("prescriptionDataUrl", "");
  };

  const submit = () => {
    if (!form.firstName?.trim() || !form.lastName?.trim()) {
      alert("Prénom et nom requis.");
      return;
    }
    saveProfile(form);
    nav("/portal");
  };

  return (
    <AppShell showTopBar={false} showHome={false}>
      <PageShell title="Inscription IURIS" backTo="/">
        <p className="text-slate-500 dark:text-slate-300">
          Renseignez les informations essentielles.
        </p>

        <div className="mt-4 grid gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
              placeholder="Prénom"
              value={form.firstName}
              onChange={(e) => set("firstName", e.target.value)}
            />
            <input
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
              placeholder="Nom"
              value={form.lastName}
              onChange={(e) => set("lastName", e.target.value)}
            />
          </div>

          <input
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
            placeholder="Date de naissance (YYYY-MM-DD)"
            value={form.birthDate ?? ""}
            onChange={(e) => set("birthDate", e.target.value)}
          />

          <input
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
            placeholder="Adresse / Ville"
            value={form.address ?? ""}
            onChange={(e) => set("address", e.target.value)}
          />

          <input
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
            placeholder="Poids (kg)"
            value={form.weightKg ?? ""}
            onChange={(e) => set("weightKg", e.target.value)}
          />

          <textarea
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
            rows={3}
            placeholder="Antécédents (optionnel)"
            value={form.antecedents ?? ""}
            onChange={(e) => set("antecedents", e.target.value)}
          />

          <textarea
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
            rows={3}
            placeholder="Allergies (optionnel)"
            value={form.allergies ?? ""}
            onChange={(e) => set("allergies", e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
              placeholder="Contact urgence 1 (tel)"
              value={form.emergency1 ?? ""}
              onChange={(e) => set("emergency1", e.target.value)}
            />
            <input
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-slate-900 dark:text-white"
              placeholder="Contact urgence 2 (tel)"
              value={form.emergency2 ?? ""}
              onChange={(e) => set("emergency2", e.target.value)}
            />
          </div>

          {/* Ordonnance */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3">
            <p className="text-slate-900 dark:text-white font-semibold">
              Ajouter une ordonnance (optionnel)
            </p>
            <p className="text-slate-500 dark:text-slate-300 text-sm mt-1">
              PDF ou photo.
            </p>

            <input
              type="file"
              accept=".pdf,image/*"
              className="mt-3 block w-full text-slate-700 dark:text-slate-200"
              onChange={(e) => onFile(e.target.files?.[0] ?? null)}
            />

            {form.prescriptionFileName ? (
              <p className="text-slate-500 dark:text-slate-300 text-sm mt-2">
                Fichier :{" "}
                <span className="font-semibold">{form.prescriptionFileName}</span>
              </p>
            ) : null}
          </div>

          <button
            onClick={submit}
            className="mt-2 w-full rounded-2xl px-6 py-4 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 font-semibold"
          >
            Rejoindre
          </button>
        </div>
      </PageShell>
    </AppShell>
  );
}
