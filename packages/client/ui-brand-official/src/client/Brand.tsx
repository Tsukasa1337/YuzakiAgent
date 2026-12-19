import type { SidebarBrandMarkOwnerProps } from '@deepseek-ai/dsh-client-ui-sidebar/client'
const BRAND_NAME = 'YuzakiAgent'

/**
 * Render the official mark with the presentation requested by its host surface.
 * @param props - Host-supplied mark presentation.
 * @returns null; YuzakiAgent uses text branding without the official mark.
 */
export function OfficialBrandMark(_props: SidebarBrandMarkOwnerProps) {
  return null
}

/**
 * Render the official name artwork without its independently slotted mark.
 * @returns the YuzakiAgent name.
 */
export function OfficialBrandName() {
  return <span>{BRAND_NAME}</span>
}
