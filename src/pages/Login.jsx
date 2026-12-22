import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLogin } from '../utils/validation'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const redirect = new URLSearchParams(location.search).get('redirect') || '/account'
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateLogin(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; const result = login(form); if (result.error) setErrors({ form: result.error }); else navigate(redirect, { replace: true }) }
  return <section className="auth-page container"><div className="auth-art"><img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85" alt="Fresh croissants" /><div><span>Welcome back</span><strong>There’s always<br />something warm.</strong></div></div><div className="auth-card"><span className="eyebrow">Your bakery account</span><h1>Come on <em>in.</em></h1><p className="auth-intro">Sign in to keep your favorites close and your next order easy.</p>{errors.form && <p className="form-error form-error-banner">{errors.form}</p>}<form onSubmit={submit} className="stacked-form"><label>Email address<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{errors.email}</small>}</label><label>Password<input name="password" type="password" value={form.password} onChange={updateField} placeholder="Your password" />{errors.password && <small>{errors.password}</small>}</label><button className="button button-dark form-button" type="submit">Sign in <span>↗</span></button></form><p className="auth-switch">New to Golden Crust? <Link to="/register">Create an account</Link></p><p className="demo-note">Local demo only: account details are stored in this browser for this educational project.</p></div></section>
}
