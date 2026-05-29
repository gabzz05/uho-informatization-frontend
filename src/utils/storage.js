export function setToken(token) { localStorage.setItem('uho_token', token) }
export function getToken() { return localStorage.getItem('uho_token') }
export function removeToken() { localStorage.removeItem('uho_token') }
