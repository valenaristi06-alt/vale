/** Minimal className merge — filters falsy tokens */
export function cn(...parts: (string | false | undefined | null)[]) {
  return parts.filter(Boolean).join(" ");
}
