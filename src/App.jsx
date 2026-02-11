import { useState } from 'react'
import { useEffect } from 'react';
import './App.scss'
import ProductForm from './components/ProductForm'
import ProductFilters from './components/ProductFilters';
import ProductList from './components/ProductList';

function App() {
	//useState for Products/ lazy initialization
	const [products, setProducts] = useState(() => {
		const saved = localStorage.getItem("products");
		return saved ? JSON.parse(saved) : [];
	});

	//data synchronization 
	useEffect(() => {
		localStorage.setItem("products", JSON.stringify(products));
	}, [products]);

	//useState for filter
	const [filter, setFilter] = useState("all");

	//add Product

	const addProduct = (text) => {
		setProducts([
			...products,
			{
				id: Date.now(),
				text,
				available: true,
			},
		]);
	};

	//available/not available
	const toggleProduct = (id) => {
		setProducts(products.map((product) =>
			product.id === id
				? { ...product, available: !product.available }
				: product
		));
	};


	//deleteProduct
	const deleteProduct = (id) => {
		setProducts(products.filter((product) => product.id !== id));
	};
	//filters
	const filteredProducts = products.filter((product) => {
		if (filter === "all") return true;
		if (filter === "available") return product.available;
		return !product.available;
	});


	return (
		<div className="product">
			<h1 className='product__title'>Product List</h1>
			<ProductForm addProduct={addProduct} />
			<ProductFilters
				filter={filter}
				setFilter={setFilter}
			/>
			<ProductList
				products={filteredProducts}
				toggleProduct={toggleProduct}
				deleteProduct={deleteProduct}
			/>

		</div>
	)
}

export default App
