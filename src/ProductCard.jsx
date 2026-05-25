import ProductCard from './ProductCard';

export default function ProductGrid() {
    return (
        <main className="product-grid-container">
            <h2>siatka produktów</h2>
            <div className="product-grid">
                <ProductCard />
                <ProductCard />
                <ProductCard />
                <ProductCard />
            </div>
        </main>
    );
}