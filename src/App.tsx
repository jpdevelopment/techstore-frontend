import { ProductCard } from './components/ProductCard/ProductCard';
import { mockProducts } from './features/products/mock-products';
import './styles/catalog.css';
function App() {
    return (
        <main className="catalog">
            <h1 className="catalog__title">TechStore</h1>
            <section className="catalog__grid">
                {mockProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </section>
        </main>
    );
}

export default App;
