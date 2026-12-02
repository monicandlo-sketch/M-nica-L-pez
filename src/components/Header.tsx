import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'INICIO' },
  { href: '#jabones', label: 'JABONES' },
  { href: '#beneficios', label: 'BENEFICIOS' },
  { href: '#testimonios', label: 'TESTIMONIOS' },
  { href: '#contacto', label: 'CONTACTO' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#inicio"
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm shrink-0"
        >
          <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center transition-transform duration-state-change group-hover:scale-105 shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              spa
            </span>
          </span>
          <span className="font-headline text-headline-md text-light-primary tracking-tight whitespace-nowrap">
            ECO NATURA
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-md uppercase text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="open-cart-btn"
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrito de compras (${cartCount} productos)`}
            className="relative inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md text-light-primary"
              aria-hidden="true"
            >
              shopping_bag
            </span>
            <span className="hidden sm:inline">Carrito</span>
            <span
              id="cart-count-badge"
              className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
            >
              {cartCount}
            </span>
          </button>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Menú móvil"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded font-label text-label-lg uppercase text-light-on-surface hover:bg-light-surface-container transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
