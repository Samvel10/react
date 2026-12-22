import { useLanguage } from '../context/LanguageContext'

export default function LanguageSwitch() {
  const { language, toggleLanguage, t } = useLanguage()
  return <button type="button" className="language-switch" onClick={toggleLanguage} aria-label={t('languageSwitchLabel')}><span className={language === 'en' ? 'active' : ''}>EN</span><i>/</i><span className={language === 'hy' ? 'active' : ''}>ՀԱՅ</span></button>
}
