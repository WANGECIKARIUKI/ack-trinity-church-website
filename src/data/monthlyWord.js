export const defaultMonthlyWord = {
  month: 'NOVEMBER 2026',
  theme: 'Rooted in hope, growing in love',
  verse: 'Rejoicing in hope; patient in tribulation; continuing instant in prayer.',
  reference: 'Romans 12:12 (KJV)',
  reflection: 'A reminder to remain hopeful, steady in difficult seasons and faithful in prayer.',
  label: 'WORD FOR THE MONTH'
}

const STORAGE_KEY = 'ack-trinity-monthly-word'

export function getMonthlyWord() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultMonthlyWord, ...JSON.parse(saved) } : defaultMonthlyWord
  } catch {
    return defaultMonthlyWord
  }
}

export function saveMonthlyWord(word) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(word))
  window.dispatchEvent(new CustomEvent('ack-monthly-word-updated'))
}

export function subscribeToMonthlyWord(callback) {
  const handleUpdate = () => callback(getMonthlyWord())
  window.addEventListener('ack-monthly-word-updated', handleUpdate)
  window.addEventListener('storage', handleUpdate)
  return () => {
    window.removeEventListener('ack-monthly-word-updated', handleUpdate)
    window.removeEventListener('storage', handleUpdate)
  }
}
