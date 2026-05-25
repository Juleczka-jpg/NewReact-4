import Header from './Header';
import ProductGrid from './ProductGrid';
import Footer from './Footer';
import './App.css';

export default function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <ProductGrid />
      <Footer />
    </div>
  );
}