function ProductInfoPanel({ product, onClose }) {
  if (!product) {
    return null;
  }

  return (
    <aside className="product-info-panel">
      <button
        className="product-info-panel__close"
        type="button"
        onClick={onClose}
        aria-label="Close product information"
      >
        x
      </button>

      <p className="product-info-panel__eyebrow">Selected jewelry</p>
      <h2>{product.name}</h2>

      <dl className="product-info-panel__details">
        <div>
          <dt>Purity</dt>
          <dd>{product.purity}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{product.weight}</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd>{product.price}</dd>
        </div>
      </dl>
    </aside>
  );
}

export default ProductInfoPanel;
