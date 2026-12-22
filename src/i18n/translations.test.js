import { describe, expect, it } from 'vitest'
import { getLocalizedProduct, getTranslation } from './translations'

const product = { id: 'classic-sourdough', name: 'Classic Sourdough', category: 'Bread', description: 'A naturally leavened loaf.' }

describe('translations', () => {
  it('returns English by default and Armenian copy for translated keys', () => {
    expect(getTranslation('en', 'nav.shop')).toBe('Shop')
    expect(getTranslation('hy', 'nav.shop')).toBe('Խանութ')
  })

  it('localizes product display fields while keeping the product id stable', () => {
    const localized = getLocalizedProduct(product, 'hy')
    expect(localized.id).toBe(product.id)
    expect(localized.name).toBe('Դասական թթխմորով հաց')
    expect(localized.category).toBe('Հաց')
    expect(localized.description).toContain('թթխմոր')
  })
})
