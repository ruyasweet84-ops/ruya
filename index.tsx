import React from 'react';
import { createRoot } from 'react-dom/client';

// --- Type Definitions ---
interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  imageUrl: string;
}

// --- Mock Data ---
const products: Product[] = [
  {
    id: 1,
    name: 'باقلاوە',
    description: 'چەندین چینی هەویری تەنک لەگەڵ گوێز یان فستق، کە بە شەربەتێکی شیرین تەڕ کراوە.',
    price: '١٥٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1583812423502-393d2506e30b?q=80&w=800',
  },
  {
    id: 2,
    name: 'کلێچە',
    description: 'شیرینییەکی نەریتی کوردییە کە بەزۆری بۆ جەژنەکان دروست دەکرێت، پڕکراوە لە خورما یان گوێز.',
    price: '١٢٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1625937326466-200a10381648?q=80&w=800',
  },
  {
    id: 3,
    name: 'کنافە',
    description: 'شیرینییەکی بەناوبانگی ڕۆژهەڵاتی ناوەڕاستە بە پەنیری شیرین و شەعریەی تەنک.',
    price: '١٠٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1618825181753-88331a4a7a8a?q=80&w=800',
  },
  {
    id: 4,
    name: 'گەزۆ (مەن السەما)',
    description: 'نوقڵێکی سپی نەرمە کە لەگەڵ فستق تێکەڵ کراوە، شیرینییەکی شاهانەیە.',
    price: '١٨٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1599599810703-76c24309327e?q=80&w=800',
  },
  {
    id: 5,
    name: 'زلوبیە',
    description: 'هەویرێکی سوورکراوەی پێچراوە کە لە شەربەتدا هەڵکێشراوە، تامێکی شیرین و قرچە.',
    price: '٨٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1631206753348-db238a8a1532?q=80&w=800',
  },
  {
    id: 6,
    name: 'لوقمە',
    description: 'تۆپەڵە هەویری بچووکی شیرین و سوورکراوە کە بە شەربەت یان هەنگوین ڕووپۆش کراوە.',
    price: '٧٬٠٠٠ دینار',
    imageUrl: 'https://images.unsplash.com/photo-1554498218-69e38c5b357d?q=80&w=800',
  },
];

// --- Components ---

const Header = () => (
  <header className="header" aria-label="سەرەکی">
    <h1>تامی کوردستان</h1>
  </header>
);

// FIX: Explicitly typing ProductCard as a React.FC helps TypeScript correctly handle React-specific props like `key` during list rendering, resolving the type error.
const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <article className="product-card" aria-labelledby={`product-title-${product.id}`}>
    <img src={product.imageUrl} alt={product.name} className="product-image" />
    <div className="product-info">
      <h3 id={`product-title-${product.id}`}>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-footer">
        <span className="product-price">{product.price}</span>
        <button className="add-to-cart-btn" aria-label={`زیادکردنی ${product.name} بۆ سەبەتە`}>
          زیادیکە بۆ سەبەتە
        </button>
      </div>
    </div>
  </article>
);

const ProductList = () => (
  <section className="product-list" aria-labelledby="products-heading">
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </section>
);

const Footer = () => (
  <footer className="footer">
    <p>&copy; ٢٠٢٤ تامی کوردستان. هەموو مافێکی پارێزراوە.</p>
  </footer>
);


const App = () => {
  return (
    <>
      <Header />
      <main>
        <div className="welcome-section">
          <h2 id="products-heading">شیرینییە تایبەتەکانمان</h2>
          <p>چێژ لە باشترین و بەتامترین شیرینی کوردەواری وەربگرە</p>
        </div>
        <ProductList />
      </main>
      <Footer />
    </>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
