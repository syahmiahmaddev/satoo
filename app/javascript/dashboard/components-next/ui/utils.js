import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges conditional class names and resolves conflicting Tailwind utilities,
 * so a consumer-supplied class always wins over a component default.
 *
 * @param {...any} inputs - clsx-compatible class values
 * @returns {string}
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
