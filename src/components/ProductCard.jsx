import { useState } from 'react';
import { formatPrice } from '../utils/filterProducts';

/**
 * Displays a single sample product card with image, category, title, price, and description.
 */
function ProductCard({ product }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="product-card" data-testid="product-card">
      <div className="product-image-wrap">
        {!imageFailed ? (
          <img
            src={product.image}
            alt={product.imageAlt || product.name}
            className="product-image"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="product-image-fallback" role="img" aria-label={product.name}>
            <span>{product.category}</span>
          </div>
        )}
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="product-category">{product.category}</span>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>

        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
      </div>
    </article>
  );
}

export default ProductCard;
