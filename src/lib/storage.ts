export type UserProfile = {
  firstName: string;
  lastName: string;
  birthDate?: string;
  address?: string;
  weightKg?: string;
  allergies?: string;
  antecedents?: string;
  emergency1?: string;
  emergency2?: string;

  // ✅ ordonnance (optionnel)
  prescriptionFileName?: string;
  prescriptionDataUrl?: string; // base64 (si petit fichier)
};

const KEY = "iuris_profile_v1";

export function loadProfile(): UserProfile | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function saveProfile(p: UserProfile) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function clearProfile() {
  localStorage.removeItem(KEY);
}
