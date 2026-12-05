export function getInitials(name?: string): string {
  if (!name?.trim()) {
    return "";
  }

  const words = name.trim().split(/\s+/);

  const first = Array.from(words[0])[0] ?? "";

  if (words.length === 1) {
    return first.toUpperCase();
  }

  const last = Array.from(words[words.length - 1])[0] ?? "";

  return `${first}${last}`.toUpperCase();
}
