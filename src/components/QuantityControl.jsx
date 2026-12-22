import { useLanguage } from '../context/LanguageContext'

export default function QuantityControl({ quantity, onDecrease, onIncrease }) {
  const { t } = useLanguage()
  return <div className="quantity-control" aria-label={t('common.quantity')}><button type="button" onClick={onDecrease} aria-label={t('common.decrease')}>−</button><span>{quantity}</span><button type="button" onClick={onIncrease} aria-label={t('common.increase')}>+</button></div>
}
