import type { TransactionDTO } from "../api";

export type TransactionSection = {
  key: string;
  title: string;
  dateLabel: string;
  data: TransactionDTO[];
};

const weekdayFormatter = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
});

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function getDateKey(date: Date): string {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function groupTransactionsByDate(
  transactions: TransactionDTO[],
  now = new Date(),
): TransactionSection[] {
  const groups = new Map<string, TransactionSection>();

  const yesterday = new Date(now);

  yesterday.setDate(yesterday.getDate() - 1);

  const todayKey = getDateKey(now);

  const yesterdayKey = getDateKey(yesterday);

  for (const transaction of transactions) {
    const date = new Date(transaction.createdAt);

    const isValidDate = !Number.isNaN(date.getTime());

    const key = isValidDate ? getDateKey(date) : "unknown";

    let section = groups.get(key);

    if (!section) {
      let title = "Unknown date";

      let dateLabel = "";

      if (isValidDate) {
        if (key === todayKey) {
          title = "Today";
        } else if (key === yesterdayKey) {
          title = "Yesterday";
        } else {
          title = weekdayFormatter.format(date);
        }

        dateLabel =
          date.getFullYear() === now.getFullYear()
            ? dateFormatter.format(date)
            : fullDateFormatter.format(date);
      }

      section = {
        key,
        title,
        dateLabel,
        data: [],
      };

      groups.set(key, section);
    }

    section.data.push(transaction);
  }

  return Array.from(groups.values());
}
