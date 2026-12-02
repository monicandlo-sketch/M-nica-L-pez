import { useEffect, useState } from 'react';
import type { SoapProduct } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface ProductDetailModalProps {
  product: SoapProduct | null;
  onClose: () => void;
  onAddToCart: (productId: string, qty: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const outOfStock = product.stock <= 0;
  const maxQty = Math.max(1, product.stock);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/60 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-light-surface border border-light-outline-variant rounded-xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 bg-light-surface-container relative">
          <BotanicalImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full min-h-[240px] object-cover"
          />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface/90 text-light-on-surface font-label text-label-sm border border-light-outline-variant">
            {product.category}
          </span>
        </div>

        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div>
                <h3
                  id="product-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {product.name}
                </h3>
                <p className="font-label text-label-md text-light-secondary mt-1">
                  {product.weight}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle de producto"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="pt-2 flex items-baseline justify-between border-t border-light-outline-variant">
              <span className="font-title text-headline-md text-light-primary tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              <span
                className={`font-label text-label-md tabular-nums ${
                  outOfStock ? 'text-light-error' : 'text-light-secondary'
                }`}
              >
                {outOfStock ? 'Sin existencias' : `Disponibles: ${product.stock}`}
              </span>
            </div>

            <div className="pt-2 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-tertiary">
                Ingredientes clave
              </span>
              <p className="font-label text-label-md text-light-on-surface">{product.ingredients}</p>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.properties}
            </p>

            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <p className="font-label text-label-sm uppercase text-light-primary mb-1">
                Ritual sugerido
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {product.ritual}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-md pt-4 border-t border-light-outline-variant">
            {!outOfStock && (
              <div className="flex items-center gap-gutter-sm border border-light-outline-variant rounded-full px-2 py-1 bg-light-surface-container-low">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="Disminuir cantidad"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                >
                  -
                </button>
                <span className="font-label text-label-md tabular-nums min-w-[20px] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.min(maxQty, prev + 1))}
                  aria-label="Aumentar cantidad"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                >
                  +
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={outOfStock}
              onClick={() => {
                onAddToCart(product.id, qty);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-gutter-xs px-5 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>{outOfStock ? 'Agotado' : 'Agregar al carrito'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
