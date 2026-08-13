import { useState, useEffect } from 'react';


const ProductCatalog = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const getProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                setProducts(data);
                setFilteredProducts(data);
                setLoading(false);
            } catch (err) {
                setError(err.message || 'Failed to load products');
                setLoading(false);
            }
        };

        getProducts();
    }, []);

    const handleSearch = (event) => {
        const term = event.target.value.toLowerCase();
        setSearchTerm(term);

        if (term === '') {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter((product) => 
                product.title.toLowerCase().includes(term)
            );
            setFilteredProducts(filtered);
        }
    };

    return (
        <div className="product-container">
            <h1>Product Catalog</h1>
            
            <div className="search-wrapper">
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={handleSearch}
                    className="search-input"
                />
            </div>

            {loading && <p className="loading-message">Loading products...</p>}

            {error && <p className="error-message">Error: {error}</p>}

            {!loading && !error && (
                <div className="product-grid">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <div key={product.id} className="product-card">
                                <img 
                                    src={product.image} 
                                    alt={product.title} 
                                    className="product-image"
                                />
                                <h3 className="product-title">{product.title}</h3>
                                <p className="product-price">${product.price}</p>
                            </div>
                        ))
                    ) : (
                        <p className="no-results">No products found matching your search.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProductCatalog;