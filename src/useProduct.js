import React, { useState, useEffect } from 'react'

export function useProducts() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch("https://dummyjson.com/products");


                if (!response.ok) {
                    throw new Error(`HTTP error status: ${response.status}`);
                }

                const data = await response.json();
                setProducts(data.products);
            } catch (err) {
                setError(err.message || 'Unknown error');

            } finally {
                setLoading(false);
            }

        }

        fetchProducts();
    }, []);
    return { products, loading, error };

}

