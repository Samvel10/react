import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLogin } from '../utils/validation'
import { useLanguage } from '../context/LanguageContext'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const { t } = useLanguage()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const redirect = new URLSearchParams(location.search).get('redirect') || '/account'
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateLogin(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; const result = login(form); if (result.error) setErrors({ form: result.error }); else navigate(redirect, { replace: true }) }
  return <section className="auth-page container"><div className="auth-art"><img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85" alt={t('auth.welcomeBack')} /><div><span>{t('auth.welcomeBack')}</span><strong>{t('auth.warm')}</strong></div></div><div className="auth-card"><span className="eyebrow">{t('auth.accountEyebrow')}</span><h1>{t('auth.loginTitleFirst')} <em>{t('auth.loginTitleSecond')}</em></h1><p className="auth-intro">{t('auth.loginIntro')}</p>{errors.form && <p className="form-error form-error-banner">{t(errors.form)}</p>}<form onSubmit={submit} className="stacked-form"><label>{t('auth.email')}<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{t(errors.email)}</small>}</label><label>{t('auth.password')}<input name="password" type="password" value={form.password} onChange={updateField} placeholder={t('auth.password')} />{errors.password && <small>{t(errors.password)}</small>}</label><button className="button button-dark form-button" type="submit">{t('auth.signIn')} <span>↗</span></button></form><p className="auth-switch">{t('auth.newHere')} <Link to="/register">{t('auth.createLink')}</Link></p><p className="demo-note">{t('auth.localDemo')}</p></div></section>
}
