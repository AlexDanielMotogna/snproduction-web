type ClassValue = string | number | null | false | undefined | ClassValue[];

/**
 * Tiny className joiner (clsx-lite). Flattens arrays and drops falsy values.
 * Enough for our controlled component variants; no Tailwind-conflict merging.
 */
export function cn(...inputs: ClassValue[]): string {
  return inputs
    .flat(Infinity as 1)
    .filter(Boolean)
    .join(" ");
}
