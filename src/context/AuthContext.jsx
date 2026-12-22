import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage('golden-crust-user', null))

  useEffect(() => {
    if (user) writeStorage('golden-crust-user', user)
    else removeStorage('golden-crust-user')
  }, [user])

  const register = ({ fullName, email, password }) => {
    const accounts = readStorage('golden-crust-accounts', [])
    if (accounts.some((account) => account.email === email.toLowerCase())) return { error: 'An account with this email already exists.' }
    const account = { fullName: fullName.trim(), email: email.toLowerCase(), password }
    writeStorage('golden-crust-accounts', [...accounts, account])
    setUser({ fullName: account.fullName, email: account.email })
    return { success: true }
  }

  const login = ({ email, password }) => {
    const accounts = readStorage('golden-crust-accounts', [])
    const account = accounts.find((candidate) => candidate.email === email.toLowerCase() && candidate.password === password)
    if (!account) return { error: 'We could not match that email and password.' }
    setUser({ fullName: account.fullName, email: account.email })
    return { success: true }
  }

  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, isAuthenticated: Boolean(user), register, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
