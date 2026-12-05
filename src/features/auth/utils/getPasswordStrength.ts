export type PasswordStrengthLevel =
  | "empty"
  | "weak"
  | "fair"
  | "good"
  | "strong";

export type PasswordStrengthResult = {
  score: number;
  level: PasswordStrengthLevel;
};

export function getPasswordStrength(password: string): PasswordStrengthResult {
  if (!password) {
    return {
      score: 0,
      level: "empty",
    };
  }

  let score = 0;

  if (password.length >= 8) {
    score++;
  }

  if (password.length >= 12) {
    score++;
  }

  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
    score++;
  }

  if (/[0-9]/.test(password) && /[^a-zA-Z0-9\s]/.test(password)) {
    score++;
  }

  if (score <= 1) {
    return { score, level: "weak" };
  }

  if (score === 2) {
    return { score, level: "fair" };
  }

  if (score === 3) {
    return { score, level: "good" };
  }

  return { score, level: "strong" };
}
