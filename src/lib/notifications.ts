export async function requestNotificationPermission() {
  if (!("Notification" in window)) return false;
  const res = await Notification.requestPermission();
  return res === "granted";
}

export function canNotify() {
  return "Notification" in window && Notification.permission === "granted";
}

export function notify(title: string, body: string, tag?: string) {
  if (!canNotify()) return;

  const options: NotificationOptions = {
    body,
    tag,
  };

  // cast pour options "urgentes" (compat navigateur)
  const urgentOptions = {
    ...options,
    renotify: true,
    requireInteraction: true,
  } as any;

  const n = new Notification(title, urgentOptions);

  // vibration (Android)
  try {
    if ("vibrate" in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
  } catch {}

  return n;
}

export function speak(text: string) {
  try {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {}
}
