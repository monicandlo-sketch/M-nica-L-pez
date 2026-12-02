import { useEffect, useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import {
  INITIAL_CHANNELS,
  INITIAL_PRODUCTS,
  INITIAL_TESTIMONIALS,
  type CartItem,
  type ContactChannels,
  type SoapProduct,
  type TestimonialItem,
} from './data/catalog';

const STORAGE_KEYS = {
  products: 'econatura_products_v1',
  cart: 'econatura_cart_v1',
  testimonials: 'econatura_testimonials_v1',
  channels: 'econatura_channels_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [products, setProducts] = useState<SoapProduct[]>(() =>
    loadFromStorage(STORAGE_KEYS.products, INITIAL_PRODUCTS),
  );
  const [cart, setCart] = useState<CartItem[]>(() => loadFromStorage(STORAGE_KEYS.cart, []));
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() =>
    loadFromStorage(STORAGE_KEYS.testimonials, INITIAL_TESTIMONIALS),
  );
  const [channels, setChannels] = useState<ContactChannels>(() =>
    loadFromStorage(STORAGE_KEYS.channels, INITIAL_CHANNELS),
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<SoapProduct | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // Ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.testimonials, JSON.stringify(testimonials));
    } catch {
      // Ignore storage quota errors
    }
  }, [testimonials]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.channels, JSON.stringify(channels));
    } catch {
      // Ignore storage quota errors
    }
  }, [channels]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = (productId: string, qtyToAdd = 1) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod || prod.stock <= 0) return;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, qty: Math.min(prod.stock, item.qty + qtyToAdd) }
            : item,
        );
      }
      return [...prev, { id: productId, qty: Math.min(prod.stock, qtyToAdd) }];
    });
    setIsCartOpen(true);
  };

  const handleIncrementCart = (productId: string) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.qty < prod.stock
          ? { ...item, qty: item.qty + 1 }
          : item,
      ),
    );
  };

  const handleDecrementCart = (productId: string) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === productId ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleUpdatePrice = (productId: string, price: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, price } : p)));
  };

  const handleUpdateStock = (productId: string, stock: number) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stock } : p)));
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: Math.min(item.qty, stock) } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const handleResetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  const handleUpdateTestimonial = (id: string, quote: string, author: string) => {
    setTestimonials((prev) =>
      prev.map((t) => (t.id === id ? { ...t, quote, author } : t)),
    );
  };

  const handleUpdateChannel = (field: keyof ContactChannels, value: string) => {
    setChannels((prev) => ({ ...prev, [field]: value }));
  };

  const handleShareExperience = () => {
    setPrefilledSubject('Quiero compartir mi experiencia con ECO NATURA');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <CatalogSection
          products={products}
          onAddToCart={(id) => handleAddToCart(id, 1)}
          onUpdatePrice={handleUpdatePrice}
          onUpdateStock={handleUpdateStock}
          onResetCatalog={handleResetCatalog}
          onInspectProduct={(product) => setInspectedProduct(product)}
        />
        <BenefitsSection />
        <TestimonialsSection
          testimonials={testimonials}
          onUpdateTestimonial={handleUpdateTestimonial}
          onShareExperienceClick={handleShareExperience}
        />
        <ContactSection
          channels={channels}
          onUpdateChannel={handleUpdateChannel}
          prefilledSubject={prefilledSubject}
        />
      </main>

      <Footer channels={channels} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        onIncrement={handleIncrementCart}
        onDecrement={handleDecrementCart}
        onRemove={handleRemoveFromCart}
      />

      <ProductDetailModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
