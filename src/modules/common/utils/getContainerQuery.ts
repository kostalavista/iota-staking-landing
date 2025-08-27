/**
 * @param {string} containerName - The name of the container query.
 * @param {number} containerSize - The size of the container query.
 *
 * @returns {string} The [CSS container query](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries).
 *
 * @example
 * ```tsx
 * const containerQuery = getContainerQuery('containerName', 500); // '@container containerName (min-width: 500px)'
 * ```
 */
export function getContainerQuery(
  containerName: string,
  containerSize: number,
): string {
  return `@container ${containerName} (min-width: ${containerSize}px)`;
}
