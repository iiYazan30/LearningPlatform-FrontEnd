export type UploadedFile = { id: string; name: string; size: number; sample?: boolean; kind?: 'code' | 'report' | 'diagram'; version?: 1 | 2 }

export const MAX_BYTES = 10 * 1024 * 1024
export const ACCEPT = '.pdf,.doc,.docx,.txt'
const OK = ['pdf', 'doc', 'docx', 'txt']

export function formatSize(bytes: number, lang: 'en' | 'ar') {
  const nf = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en', { maximumFractionDigits: 1 })
  if (bytes < 1024 * 1024) return `${nf.format(Math.max(1, Math.round(bytes / 1024)))} ${lang === 'ar' ? 'ك.ب' : 'KB'}`
  return `${nf.format(bytes / 1024 / 1024)} ${lang === 'ar' ? 'م.ب' : 'MB'}`
}

export type FileProblem = { kind: 'type' | 'size'; name: string }
export function validate(file: File): FileProblem | null {
  const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
  if (!OK.includes(ext)) return { kind: 'type', name: file.name }
  if (file.size > MAX_BYTES) return { kind: 'size', name: file.name }
  return null
}
export const toUploaded = (f: File): UploadedFile => ({ id: `${f.name}-${f.size}-${f.lastModified}-${Math.random().toString(36).slice(2, 7)}`, name: f.name, size: f.size })
