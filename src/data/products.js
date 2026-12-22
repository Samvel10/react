const images = {
  bread: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  croissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85',
  cake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85',
  pastry: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85',
  baguette: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=85',
  tart: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=85',
}

export const products = [
  { id: 'classic-sourdough', name: 'Classic Sourdough', price: 8.5, category: 'Bread', image: images.bread, description: 'A naturally leavened loaf with a crackling crust and a tender, tangy center.', featured: true, popular: true },
  { id: 'butter-croissant', name: 'Butter Croissant', price: 4.25, category: 'Pastry', image: images.croissant, description: 'Shatteringly flaky layers made with cultured butter and a slow overnight rise.', featured: true, popular: true },
  { id: 'honey-oat-loaf', name: 'Honey Oat Loaf', price: 7.75, category: 'Bread', image: images.bread, description: 'A soft sandwich loaf sweetened with local honey and finished with toasted oats.', popular: true },
  { id: 'chocolate-tart', name: 'Chocolate Tart', price: 6.5, category: 'Dessert', image: images.tart, description: 'Silky dark chocolate ganache in a crisp cocoa pastry shell.', featured: true },
  { id: 'berry-danish', name: 'Berry Danish', price: 5.25, category: 'Pastry', image: images.pastry, description: 'Buttery laminated pastry filled with vanilla cream and bright seasonal berries.', popular: true },
  { id: 'rustic-baguette', name: 'Rustic Baguette', price: 5.5, category: 'Bread', image: images.baguette, description: 'A long, golden baguette with an airy crumb made for sharing.', featured: true },
  { id: 'lemon-layer-cake', name: 'Lemon Layer Cake', price: 9.5, category: 'Cake', image: images.cake, description: 'Light lemon sponge layered with whipped mascarpone and citrus curd.', featured: true },
  { id: 'cinnamon-roll', name: 'Cinnamon Roll', price: 4.75, category: 'Pastry', image: images.pastry, description: 'A plush spiral of cinnamon sugar topped with a glossy vanilla glaze.', popular: true },
  { id: 'morning-bun', name: 'Orange Morning Bun', price: 4.5, category: 'Pastry', image: images.croissant, description: 'Crisp, caramelized layers scented with orange zest and cardamom.', popular: true },
  { id: 'chocolate-cake', name: 'Chocolate Celebration Cake', price: 42, category: 'Cake', image: images.cake, description: 'Three rich chocolate layers wrapped in a smooth cocoa buttercream.', featured: true },
  { id: 'seeded-rye', name: 'Seeded Rye', price: 9.25, category: 'Bread', image: images.bread, description: 'Deeply flavored rye bread with a generous mix of toasted seeds.', popular: true },
  { id: 'apple-galette', name: 'Apple Galette', price: 8.75, category: 'Dessert', image: images.tart, description: 'Rustic folded pastry filled with cinnamon apples and brown sugar.', featured: true },
  { id: 'almond-financier', name: 'Almond Financier', price: 3.5, category: 'Dessert', image: images.pastry, description: 'A petite brown-butter almond cake with a golden, tender edge.', popular: true },
  { id: 'country-loaf', name: 'Country Loaf', price: 8, category: 'Bread', image: images.baguette, description: 'A generous everyday loaf with a crisp crust and a mellow wheat flavor.' },
  { id: 'vanilla-berry-cupcake', name: 'Vanilla Berry Cupcake', price: 4, category: 'Cake', image: images.cake, description: 'Vanilla bean cake topped with berry buttercream and a fresh finish.', popular: true },
]

export const categories = ['All', ...new Set(products.map((product) => product.category))]

export function getProductById(id) {
  return products.find((product) => product.id === id)
}
