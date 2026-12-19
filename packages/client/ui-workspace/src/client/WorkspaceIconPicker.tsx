/** Built-in project glyphs; persistent ids live in the Workspace registry. */
import { useCallback, type ReactElement } from 'react'
import {
  IconApiOutlineRegular, IconClockOutlineRegular, IconCodeOutlineRegular, IconDatabaseOutlineRegular,
  IconFolderCloseRegular, IconFolderOpenRegular, IconGlobeOutlineRegular, IconLayersOutlineRegular,
  IconLightOutlineRegular, IconShieldOutlineRegular, IconSparkleRegular, IconTerminalOutlineRegular,
  IconUsersOutlineRegular, Tooltip,
} from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { WorkspaceIcon } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type { WorkspaceBrowserProps } from './contract/slots.ts'
import css from './WorkspaceIconPicker.module.css'

/** Built-in durable icon identifiers in palette order. */
export const WORKSPACE_ICON_IDS: readonly WorkspaceIcon[] = [
  'folder', 'code', 'terminal', 'sparkle', 'layers', 'shield', 'globe', 'database', 'api', 'light', 'clock', 'users',
]

const GLYPHS: Record<WorkspaceIcon, (props: { size?: number }) => ReactElement> = {
  folder: IconFolderCloseRegular, code: IconCodeOutlineRegular, terminal: IconTerminalOutlineRegular,
  sparkle: IconSparkleRegular, layers: IconLayersOutlineRegular, shield: IconShieldOutlineRegular,
  globe: IconGlobeOutlineRegular, database: IconDatabaseOutlineRegular, api: IconApiOutlineRegular,
  light: IconLightOutlineRegular, clock: IconClockOutlineRegular, users: IconUsersOutlineRegular,
}

/** Resolve old projections without an icon to the folder default. */
export function workspaceIconOf(value: WorkspaceIcon | undefined): WorkspaceIcon {
  return value !== undefined && Object.hasOwn(GLYPHS, value) ? value : 'folder'
}

/** Render a project glyph at sidebar or picker scale. */
export function WorkspaceIconGlyph({ icon, size = 16, expanded = false }: {
  icon: WorkspaceIcon | undefined
  size?: number
  expanded?: boolean
}) {
  const id = workspaceIconOf(icon)
  if (id === 'folder' && expanded) return <IconFolderOpenRegular size={size} />
  const Glyph = GLYPHS[id]
  return <Glyph size={size} />
}

function WorkspaceIconOption({ id, label, selected, disabled, onChange }: {
  id: WorkspaceIcon
  label: string
  selected: boolean
  disabled: boolean
  onChange: (icon: WorkspaceIcon) => void
}) {
  const choose = useCallback(() => { onChange(id) }, [id, onChange])
  return (
    <Tooltip label={label} side="top" delayMs={300}>
      <button
        type="button"
        className={css.option}
        data-workspace-icon={id}
        aria-label={label}
        aria-pressed={selected}
        disabled={disabled}
        onClick={choose}
      >
        <WorkspaceIconGlyph icon={id} />
      </button>
    </Tooltip>
  )
}

/** Accessible icon palette used while configuring a project. */
export function WorkspaceIconPicker({ value, onChange, disabled = false, t }: {
  value: WorkspaceIcon
  onChange: (icon: WorkspaceIcon) => void
  disabled?: boolean
  t: WorkspaceBrowserProps['t']
}) {
  return (
    <div className={css.picker} role="group" aria-label={t('icon.label')}>
      {WORKSPACE_ICON_IDS.map(id => (
        <WorkspaceIconOption
          key={id}
          id={id}
          label={t(`icon.${id}`)}
          selected={workspaceIconOf(value) === id}
          disabled={disabled}
          onChange={onChange}
        />
      ))}
    </div>
  )
}
