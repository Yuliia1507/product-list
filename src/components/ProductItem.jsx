import TrashIcon from "./icons/TrashIcon";
import AvailabilityToggle from "./AvailabilityToggle";

function ProductItem({ product, toggleProduct, deleteProduct }) {
	return (
		<li className={`product__item ${product.available ? "available" : ""}`} >
			<span className="product__text">
				{product.text}
			</span>
			<AvailabilityToggle
				checked={product.available}
				onToggle={() => toggleProduct(product.id)}
			/>

			<button className="product__btn-delete"
				onClick={(e) => {
					e.stopPropagation();
					deleteProduct(product.id)
				}}
				aria-label="delete product item">
				<TrashIcon />
			</button>
		</li>
	);
}

export default ProductItem;

