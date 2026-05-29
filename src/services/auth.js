import { setToken, removeToken } from '../utils/storage'
export async function login(username, password) { setToken('MOCK_INSTITUCIONAL_JWT'); return { data: { access: 'MOCK' } }; }
export function logout() { removeToken() }
