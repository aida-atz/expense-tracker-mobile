export function getInitials(name?: string): string {
  const trimmedName = name?.trim();

  if (!trimmedName) {
    return "";
  }

  const words = trimmedName.split(/\s+/);

  const first = Array.from(words[0])[0] ?? "";

  const last =
    words.length > 1 ? (Array.from(words[words.length - 1])[0] ?? "") : "";

  return `${first}${last}`.toUpperCase();
}
