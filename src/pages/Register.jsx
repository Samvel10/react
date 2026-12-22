import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateRegistration } from '../utils/validation'
import { useLanguage } from '../context/LanguageContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const { t } = useLanguage()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateRegistration(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) return; const result = register(form); if (result.error) setErrors({ form: result.error }); else navigate('/account', { replace: true }) }
  return <section className="auth-page container"><div className="auth-art auth-art-alt"><img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85" alt={t('auth.homeHere')} /><div><span>{t('auth.homeHere')}</span><strong>{t('auth.next')}</strong></div></div><div className="auth-card"><span className="eyebrow">{t('auth.registerEyebrow')}</span><h1>{t('auth.registerTitleFirst')} <em>{t('auth.registerTitleSecond')}</em></h1><p className="auth-intro">{t('auth.registerIntro')}</p>{errors.form && <p className="form-error form-error-banner">{t(errors.form)}</p>}<form onSubmit={submit} className="stacked-form"><label>{t('auth.fullName')}<input name="fullName" value={form.fullName} onChange={updateField} placeholder={t('auth.fullName')} />{errors.fullName && <small>{t(errors.fullName)}</small>}</label><label>{t('auth.email')}<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{t(errors.email)}</small>}</label><label>{t('auth.password')}<input name="password" type="password" value={form.password} onChange={updateField} placeholder={t('auth.password')} />{errors.password && <small>{t(errors.password)}</small>}</label><label>{t('auth.confirmPassword')}<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={updateField} placeholder={t('auth.confirmPassword')} />{errors.confirmPassword && <small>{t(errors.confirmPassword)}</small>}</label><button className="button button-dark form-button" type="submit">{t('auth.create')} <span>↗</span></button></form><p className="auth-switch">{t('auth.already')} <Link to="/login">{t('auth.signInLink')}</Link></p><p className="demo-note">{t('auth.securityNote')}</p></div></section>
}
