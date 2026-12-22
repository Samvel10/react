export default function QuantityControl({ quantity, onDecrease, onIncrease }) {
  return <div className="quantity-control" aria-label="Quantity selector"><button type="button" onClick={onDecrease} aria-label="Decrease quantity">−</button><span>{quantity}</span><button type="button" onClick={onIncrease} aria-label="Increase quantity">+</button></div>
}
