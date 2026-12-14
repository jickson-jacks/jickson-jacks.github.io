export const asset = (p) => (!p ? '' : /^(https?:|data:)/.test(p) ? p : import.meta.env.BASE_URL + p.replace(/^\//, ''))
export const url = (p) => (p && !/^https?:/.test(p) ? `https://${p}` : p)
