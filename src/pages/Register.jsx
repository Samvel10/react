import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateRegistration } from '../utils/validation'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateRegistration(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; const result = register(form); if (result.error) setErrors({ form: result.error }); else navigate('/account', { replace: true }) }
  return <section className="auth-page container"><div className="auth-art auth-art-alt"><img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85" alt="Artisan bread" /><div><span>Make yourself at home</span><strong>Your next favorite<br />is baking.</strong></div></div><div className="auth-card"><span className="eyebrow">Join the table</span><h1>Start with <em>something good.</em></h1><p className="auth-intro">Create a local demo account to save bakes and check out faster.</p>{errors.form && <p className="form-error form-error-banner">{errors.form}</p>}<form onSubmit={submit} className="stacked-form"><label>Full name<input name="fullName" value={form.fullName} onChange={updateField} placeholder="Your full name" />{errors.fullName && <small>{errors.fullName}</small>}</label><label>Email address<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{errors.email}</small>}</label><label>Password<input name="password" type="password" value={form.password} onChange={updateField} placeholder="At least 6 characters" />{errors.password && <small>{errors.password}</small>}</label><label>Confirm password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={updateField} placeholder="Repeat your password" />{errors.confirmPassword && <small>{errors.confirmPassword}</small>}</label><button className="button button-dark form-button" type="submit">Create account <span>↗</span></button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p><p className="demo-note">This is a frontend-only educational demo. Passwords are stored locally and are not securely protected.</p></div></section>
}
