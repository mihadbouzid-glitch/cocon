import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "fr-FR";
  u.rate = 1;
  u.pitch = 1;
  window.speechSynthesis.speak(u);
}

export default function ChatbotButton() {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    if (open) speak("Salut, je suis Iuris. De quoi avez-vous besoin ?");
  }, [open]);

  const go = (path: string) => {
    setOpen(false);
    nav(path);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-5 right-5 z-50
          h-14 w-14 rounded-full shadow-lg
          bg-slate-900 hover:bg-slate-800 text-white
          dark:bg-slate-800 dark:hover:bg-slate-700
          flex items-center justify-center
        "
        aria-label="Assistant Iuris"
        title="Assistant Iuris"
      >
        💬
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
          />

          <div
            className="
              absolute bottom-20 right-5 w-[340px] max-w-[90vw]
              rounded-3xl shadow-xl border
              bg-white border-slate-200
              dark:bg-slate-900 dark:border-slate-800
              p-4
            "
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-slate-900 dark:text-white font-semibold">
                  Iuris
                </p>
                <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
                  Salut, je suis Iuris. De quoi avez-vous besoin ?
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="
                  rounded-xl px-3 py-1.5
                  text-slate-600 hover:bg-slate-100
                  dark:text-slate-300 dark:hover:bg-slate-800
                "
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>

            <div className="mt-3 grid gap-2">
              <button
                onClick={() => go("/meds")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                💊 Médicaments
              </button>

              <button
                onClick={() => go("/phone")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                📞 Téléphone
              </button>

              <button
                onClick={() => go("/alimentation")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                🍽️ Alimentation
              </button>

              <button
                onClick={() => go("/menage")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                🧹 Ménage
              </button>

              <button
                onClick={() => go("/budget")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                💶 Budget
              </button>

              <button
                onClick={() => go("/prevention")}
                className="w-full rounded-2xl border px-3 py-2 text-left
                  border-slate-200 hover:bg-slate-50
                  dark:border-slate-800 dark:hover:bg-slate-800
                  text-slate-900 dark:text-white"
              >
                🛡️ Prévention
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
