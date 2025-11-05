/**
 * Get Asset Path
 *
 * Returns the correct path for public assets accounting for the base URL
 * This ensures assets work in both development and production
 *
 * Usage: getAssetPath('/assets/logo.png')
 */

export const getAssetPath = (path) => {
  const base = import.meta.env.BASE_URL
  // Remove leading slash from path if it exists
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  // Combine base and path, ensuring single slash
  return `${base}${cleanPath}`.replace(/\/+/g, '/')
}
