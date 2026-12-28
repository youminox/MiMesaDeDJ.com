export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mimesadedj-chat";

export const OPEN_CHAT_EVENT = "mmdj-open-chat";
export const PREFILL_CONFIGURATOR_EVENT = "mmdj-prefill-configurator";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToConfigurator(preset?: {
  level?: "beginner" | "intermediate" | "pro-club" | "vinyl-dvs";
  eventType?: "home-streaming" | "mobile-events" | "club-booth";
  space?: "compact-desk" | "home-room" | "portable-booth";
  budget?: "starter" | "balanced" | "prosumer" | "flagship";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_CONFIGURATOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("configurador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/configurador/";
  }
}
