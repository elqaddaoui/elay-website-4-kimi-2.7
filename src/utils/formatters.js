export const formatPhone = (phone) => {
  return phone.replace(/\s/g, '')
}

export const truncateText = (text, length = 100) => {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
