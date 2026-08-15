// Money is always integer cents on the wire and in the database
// (docs/DEVELOPMENT-RULES.md §16). These helpers only exist at the UI edge.

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCentsToBRL(cents: number): string {
  return BRL_FORMATTER.format(cents / 100);
}

export function centsToReaisInput(cents: number | null | undefined): string {
  if (cents === null || cents === undefined) {
    return "";
  }
  return (cents / 100).toFixed(2);
}

// Parses a simple decimal input ("249,90" or "249.90", no thousand separators) into integer cents.
export function reaisInputToCents(value: string): number | null {
  const trimmed = value.trim();
  if (trimmed === "") {
    return null;
  }

  const reais = Number(trimmed.replace(",", "."));
  return Number.isNaN(reais) ? null : Math.round(reais * 100);
}
