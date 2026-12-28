export function formatCurrency(value: string): string {
  const match = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(value.trim());

  if (!match) {
    return "\u2014";
  }

  const [, sign, whole, fraction = ""] = match;

  const digits = whole.replace(/^0+(?=\d)/, "");

  const amount = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const cents = fraction.padEnd(2, "0");

  const prefix = digits === "0" && cents === "00" ? "" : sign;

  return `${prefix}\u20AC\u00A0${amount}.${cents}`;
}
