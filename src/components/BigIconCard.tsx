import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  Icon: LucideIcon;
  color: string;
  showEuro?: boolean;
  onClick: () => void;
};

export default function BigIconCard({
  title,
  Icon,
  color,
  showEuro = false,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="
        w-full
        rounded-3xl
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        shadow-sm
        hover:shadow-md
        transition
        p-6
        flex
        flex-col
        items-center
        justify-center
        min-h-[180px]
        focus:outline-none
        focus:ring-4
        focus:ring-slate-200
        dark:focus:ring-slate-800
      "
    >
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: 88,
          height: 88,
          backgroundColor: `${color}22`,
        }}
      >
        <Icon size={46} strokeWidth={2.2} color={color} />

        {showEuro && (
          <div
            className="
              absolute
              -bottom-1
              -right-1
              w-7
              h-7
              rounded-full
              flex
              items-center
              justify-center
              text-white
              text-sm
              font-bold
              shadow
            "
            style={{ backgroundColor: color }}
          >
            €
          </div>
        )}
      </div>

      <p
        className="mt-4 text-lg sm:text-xl font-semibold text-center"
        style={{ color }}
      >
        {title}
      </p>
    </button>
  );
}
