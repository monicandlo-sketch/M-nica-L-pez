import { useMemo, useState } from 'react';
import {
  SOAP_CATEGORIES,
  type SoapCategory,
  type SoapProduct,
} from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface CatalogSectionProps {
  products: SoapProduct[];
  onAddToCart: (productId: string) => void;
  onUpdatePrice: (productId: string, price: number) => void;
  onUpdateStock: (productId: string, stock: number) => void;
  onResetCatalog: () => void;
  onInspectProduct: (product: SoapProduct) => void;
}

export function CatalogSection({
  products,
  onAddToCart,
  onUpdatePrice,
  onUpdateStock,
  onResetCatalog,
  onInspectProduct,
}: CatalogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SoapCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [editMode, setEditMode] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = activeCategory === 'Todos' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.ingredients.toLowerCase().includes(q) ||
        p.properties.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, activeCategory, searchQuery]);

  return (
    <section id="jabones" className="py-16 lg:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-tertiary">
              Colección Botánica
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Nuestros jabones artesanales
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Elaborados en pequeños lotes con aceites vegetales y extractos botánicos. Puedes
              ajustar precios y existencias directamente con el modo de edición.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm self-start lg:self-auto">
            {editMode && (
              <button
                type="button"
                onClick={onResetCatalog}
                className="inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  restart_alt
                </span>
                <span>Restablecer</span>
              </button>
            )}
            <button
              id="toggle-edit-mode"
              type="button"
              aria-pressed={editMode}
              onClick={() => setEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-gutter-xs px-4 py-2.5 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                editMode
                  ? 'border-light-primary bg-light-primary-container text-light-on-primary-container'
                  : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md text-light-tertiary"
                aria-hidden="true"
              >
                {editMode ? 'check_circle' : 'edit_note'}
              </span>
              <span>{editMode ? 'Guardar cambios' : 'Editar precios y stock'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-gutter-md mb-10">
          <div
            id="category-filters"
            role="group"
            aria-label="Filtrar jabones por categoría"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {SOAP_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={
                    active
                      ? 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                      : 'px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer whitespace-nowrap'
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>

          <label className="relative flex items-center w-full md:w-80">
            <span className="sr-only">Buscar jabones</span>
            <span
              className="material-symbols-outlined absolute left-4 text-light-outline pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="soap-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar jabón o ingrediente..."
              className="w-full rounded-full pl-11 pr-4 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none transition-colors duration-state-change"
            />
          </label>
        </div>

        {filteredProducts.length > 0 ? (
          <div
            id="products-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
          >
            {filteredProducts.map((product) => {
              const outOfStock = product.stock <= 0;
              return (
                <article
                  key={product.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-sm flex flex-col h-full transition-transform duration-state-change ease-state-change hover:-translate-y-1"
                >
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label={`Ver detalles de ${product.name}`}
                    className="relative overflow-hidden bg-light-surface-container text-left block w-full group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <BotanicalImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full aspect-[4/3] object-cover transition-transform duration-surface-enter group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface/90 text-light-on-surface font-label text-label-sm border border-light-outline-variant">
                      {product.category}
                    </span>
                  </button>

                  <div className="p-6 flex flex-col gap-gutter-sm flex-1">
                    <header className="flex items-start justify-between gap-gutter-sm">
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(product)}
                          className="text-left hover:text-light-primary transition-colors cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>

                      {editMode ? (
                        <label className="flex items-center gap-1 shrink-0">
                          <span className="font-label text-label-sm text-light-outline">$</span>
                          <input
                            type="number"
                            step="0.50"
                            min="0"
                            value={product.price}
                            onChange={(e) =>
                              onUpdatePrice(
                                product.id,
                                Math.max(0, parseFloat(e.target.value) || 0),
                              )
                            }
                            aria-label={`Precio de ${product.name}`}
                            className="w-20 rounded px-2 py-1 border border-light-primary bg-light-surface font-title text-title-md text-light-primary tabular-nums"
                          />
                        </label>
                      ) : (
                        <span className="font-title text-title-lg text-light-primary tabular-nums shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      )}
                    </header>

                    <p className="font-label text-label-md text-light-tertiary">
                      {product.ingredients}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {product.properties}
                    </p>
                  </div>

                  <footer className="px-6 pb-6 pt-3 border-t border-light-outline-variant/60 flex items-center justify-between gap-gutter-md">
                    {editMode ? (
                      <label className="flex items-center gap-gutter-xs">
                        <span className="font-label text-label-md text-light-secondary">
                          Stock:
                        </span>
                        <input
                          type="number"
                          min="0"
                          value={product.stock}
                          onChange={(e) =>
                            onUpdateStock(
                              product.id,
                              Math.max(0, parseInt(e.target.value, 10) || 0),
                            )
                          }
                          aria-label={`Stock de ${product.name}`}
                          className="w-16 rounded px-2 py-1 border border-light-primary bg-light-surface font-label text-label-md text-light-on-surface tabular-nums"
                        />
                      </label>
                    ) : (
                      <span
                        className={`font-label text-label-md tabular-nums ${
                          outOfStock ? 'text-light-error' : 'text-light-secondary'
                        }`}
                      >
                        {outOfStock ? 'Sin existencias' : `Disponibles: ${product.stock}`}
                      </span>
                    )}

                    <button
                      type="button"
                      disabled={outOfStock}
                      onClick={() => onAddToCart(product.id)}
                      className="inline-flex items-center justify-center gap-gutter-xs px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change hover:bg-light-on-primary-container disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        shopping_bag
                      </span>
                      <span>{outOfStock ? 'Agotado' : 'Agregar al carrito'}</span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        ) : (
          <div
            id="products-empty"
            className="py-12 px-6 text-center bg-light-surface-container-low rounded-lg border border-light-outline-variant flex flex-col items-center gap-2"
          >
            <span
              className="material-symbols-outlined text-headline-lg text-light-outline mb-1"
              aria-hidden="true"
            >
              search_off
            </span>
            <p className="font-title text-title-md text-light-on-surface">
              No encontramos jabones con ese criterio
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Prueba otro ingrediente o selecciona la categoría «Todos».
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('Todos');
                setSearchQuery('');
              }}
              className="mt-3 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors cursor-pointer"
            >
              Mostrar todos los jabones
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
