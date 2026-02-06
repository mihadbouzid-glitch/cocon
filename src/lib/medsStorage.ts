export type MedTime = string; // "08:00"
export type Med = {
  id: string;
  name: string;
  dose: string;
  times: MedTime[];
  active: boolean;
};

const KEY = "cocon_meds_v1";

export function loadMeds(): Med[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Med[];
  } catch {
    return [];
  }
}

export function saveMeds(meds: Med[]) {
  localStorage.setItem(KEY, JSON.stringify(meds));
}
