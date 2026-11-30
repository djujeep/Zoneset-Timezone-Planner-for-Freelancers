import {
  CodeIcon,
  DotsThreeIcon,
  HeadsetIcon,
  MegaphoneIcon,
  PenNibIcon,
  PencilLineIcon,
  VideoCameraIcon,
} from '@phosphor-icons/react'

export const ROLES = [
  { id: 'developer', label: 'Developer', Icon: CodeIcon, color: '#0f7f72', match: /dev|engineer|program|coder|software/i },
  { id: 'designer', label: 'Designer', Icon: PenNibIcon, color: '#c2410c', match: /design|\bui\b|\bux\b|graphic|illustrat/i },
  { id: 'writer', label: 'Writer', Icon: PencilLineIcon, color: '#9a3412', match: /writ|copy|content|editor|journal|blog/i },
  { id: 'assistant', label: 'Virtual assistant', Icon: HeadsetIcon, color: '#2563eb', match: /assist|\bva\b|support|admin/i },
  { id: 'marketer', label: 'Marketer', Icon: MegaphoneIcon, color: '#be185d', match: /market|\bseo\b|social|ads|sales/i },
  { id: 'creator', label: 'Video creator', Icon: VideoCameraIcon, color: '#7c3aed', match: /video|creator|ugc|film|animat/i },
]

export const OTHER = { id: 'other', label: 'Other', Icon: DotsThreeIcon, color: '#475569' }

// Works for the preset names and for anything typed under "Other", like "UGC creator".
export function roleFor(label) {
  const text = (label || '').trim()
  if (!text) return OTHER
  return ROLES.find((role) => role.label.toLowerCase() === text.toLowerCase())
    ?? ROLES.find((role) => role.match.test(text))
    ?? OTHER
}
