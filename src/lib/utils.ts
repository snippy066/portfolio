/**
 * `cn` merges class name fragments and drops falsy values. A tiny, dependency-
 * free alternative to clsx — enough for conditional Tailwind classes without a
 * class-conflict resolver (we keep utility usage disciplined instead).
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}
