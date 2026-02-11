function ProductFilters({ filter, setFilter }) {
	return (
		<div className="product__filters" role="group" aria-label="Product filters">
			<button
				className={filter === "all" ? "active" : ""}
				onClick={() => setFilter("all")}
				aria-pressed={filter === "all"}
			>
				All
			</button>

			<button
				className={filter === "available" ? "active" : ""}
				onClick={() => setFilter("available")}
				aria-pressed={filter === "available"}
			>
				Available
			</button>

			<button
				className={filter === "unavailable" ? "active" : ""}
				onClick={() => setFilter("unavailable")}
				aria-pressed={filter === "unavailable"}
			>
				Unavailable
			</button>
		</div>
	);
}
export default ProductFilters