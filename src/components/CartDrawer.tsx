import { useEffect, useState } from 'react';
import type { CartItem, SoapProduct } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  products: SoapProduct[];
  onIncrement: (productId: string) => void;
  onDecrement: (productId: string) => void;
  onRemove: (productId: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  products,
  onIncrement,
  onDecrement,
  onRemove,
}: CartDrawerProps) {
  const [summaryVisible, setSummaryVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (cart.length === 0) {
      setSummaryVisible(false);
    }
  }, [cart.length]);

  if (!isOpen) return null;

  const lineItems = cart
    .map((item) => {
      const prod = products.find((p) => p.id === item.id);
      if (!prod) return null;
      return {
        product: prod,
        qty: item.qty,
        lineTotal: prod.price * item.qty,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = lineItems.reduce((sum, entry) => sum + entry.lineTotal, 0);

  const handleCopySummary = async () => {
    const lines = [
      'Pedido ECO NATURA:',
      ...lineItems.map(
        ({ product, qty, lineTotal }) =>
          `- ${qty}x ${product.name} ($${product.price.toFixed(2)} c/u) = $${lineTotal.toFixed(2)}`,
      ),
      `Total estimado: $${subtotal.toFixed(2)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div
        id="cart-backdrop"
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 z-50 bg-light-inverse-surface/50 transition-opacity duration-surface-enter"
      />
      <aside
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed top-0 right-0 z-50 w-full max-w-md min-h-screen max-h-screen bg-light-surface border-l border-light-outline-variant shadow-xl flex flex-col"
      >
        <header className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <h2 id="cart-drawer-title" className="font-headline text-headline-md text-light-on-surface">
              Tu carrito
            </h2>
          </div>
          <button
            id="close-cart-btn"
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div
          id="cart-items-container"
          className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-gutter-md"
        >
          {lineItems.length === 0 ? (
            <div className="py-12 text-center flex flex-col items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-headline-lg text-light-outline"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <p className="font-title text-title-md text-light-on-surface">Tu carrito está vacío</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Explora nuestra colección y elige tus jabones favoritos.
              </p>
            </div>
          ) : (
            lineItems.map(({ product, qty, lineTotal }) => (
              <div
                key={product.id}
                className="flex items-center gap-gutter-md p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
              >
                <BotanicalImage
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-title text-title-md text-light-on-surface truncate">
                    {product.name}
                  </h4>
                  <p className="font-body text-label-md text-light-primary tabular-nums">
                    ${product.price.toFixed(2)} c/u
                  </p>
                  <div className="flex items-center gap-gutter-sm mt-2">
                    <button
                      type="button"
                      onClick={() => onDecrement(product.id)}
                      aria-label={`Disminuir cantidad de ${product.name}`}
                      className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-label text-label-md tabular-nums min-w-[20px] text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      disabled={qty >= product.stock}
                      onClick={() => onIncrement(product.id)}
                      aria-label={`Aumentar cantidad de ${product.name}`}
                      className="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface flex items-center justify-center text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-gutter-sm shrink-0">
                  <button
                    type="button"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Eliminar ${product.name}`}
                    className="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      delete
                    </span>
                  </button>
                  <span className="font-title text-title-md text-light-on-surface tabular-nums">
                    ${lineTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="px-6 py-5 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Subtotal</span>
            <span
              id="cart-subtotal"
              className="font-title text-title-md text-light-on-surface tabular-nums"
            >
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-title text-title-lg text-light-on-surface">Total estimado</span>
            <span
              id="cart-total"
              className="font-title text-title-lg text-light-primary tabular-nums"
            >
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <button
            id="checkout-prepare-btn"
            type="button"
            disabled={lineItems.length === 0}
            onClick={() => setSummaryVisible(true)}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              receipt_long
            </span>
            <span>Finalizar pedido</span>
          </button>

          {summaryVisible && lineItems.length > 0 && (
            <div
              id="checkout-summary-box"
              className="p-4 rounded-md bg-light-primary-container text-light-on-primary-container text-body-md flex flex-col gap-gutter-xs"
            >
              <p className="font-title text-title-md">Resumen preparado para integración</p>
              <p className="font-body text-label-md">
                Este flujo prepara el detalle de tu pedido para enviarlo por WhatsApp o conectarlo a
                una pasarela de pagos e inventario real. No se ha procesado ningún cobro ni
                confirmado envío.
              </p>
              <button
                type="button"
                onClick={handleCopySummary}
                className="mt-2 self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-on-primary-container transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Resumen copiado' : 'Copiar resumen del pedido'}</span>
              </button>
            </div>
          )}
        </footer>
      </aside>
    </>
  );
}
