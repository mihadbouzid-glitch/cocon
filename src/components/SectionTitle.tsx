export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-slate-900 font-semibold text-base sm:text-lg">
      {children}
    </h2>
  );
}
