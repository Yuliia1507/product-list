import ProductItem from "./ProductItem";


function ProductList({ products, toggleProduct, deleteProduct }) {

	if (products.length === 0) {
		return <p className="product__empty"> No products yet</p>;
	}

	return (
		<ul className="product__list">
			{products.map((product) => (
				<ProductItem
					key={product.id}
					product={product}
					toggleProduct={toggleProduct}
					deleteProduct={deleteProduct}
				/>
			))}
		</ul>
	);
}

export default ProductList;
