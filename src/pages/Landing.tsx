import { useNavigate } from "react-router-dom";
import AppShell from "../components/AppShell";
import { loadProfile } from "../lib/storage";
import { useEffect } from "react";

export default function Landing() {
  const nav = useNavigate();

  useEffect(() => {
    const profile = loadProfile();
    if (profile?.firstName) nav("/portal");
  }, [nav]);

  return (
    <AppShell showTopBar={false} showHome={false}>
      <div className="min-h-screen flex items-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full py-10 pb-24">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-8 sm:p-10">
            <div className="text-slate-900 dark:text-white font-extrabold text-3xl sm:text-4xl">
              COCON
            </div>

            <div className="mt-2 text-lg sm:text-xl font-semibold text-slate-700 dark:text-slate-200">
              Soyez-vous chez vous
            </div>

            <p className="text-slate-500 dark:text-slate-300 mt-4 text-base sm:text-lg">
              Un assistant simple et rassurant pour organiser le quotidien.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => nav("/signup")}
                className="w-full sm:w-auto rounded-2xl px-6 py-4 bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 font-semibold"
              >
                Rejoindre
              </button>

              <button
                onClick={() => nav("/portal")}
                className="w-full sm:w-auto rounded-2xl px-6 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-semibold"
              >
                J’ai déjà un compte
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
