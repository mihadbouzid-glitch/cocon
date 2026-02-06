import React from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
  backTo?: number | string;
  children?: React.ReactNode;
};

export default function PageShell({ title, backTo = -1, children }: Props) {
  const nav = useNavigate();

  const goBack = () => {
    if (typeof backTo === "number") nav(backTo);
    else nav(backTo);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6 pb-24">
      {/* Retour */}
      <button
        onClick={goBack}
        className="text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      >
        ← Retour
      </button>

      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        {title}
      </h1>

      <div className="mt-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-sm">
        {children}
      </div>
    </div>
  );
}
