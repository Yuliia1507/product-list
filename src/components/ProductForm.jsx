import { useState, useRef, useEffect } from "react";

function ProductForm({ addProduct }) {
	const [input, setInput] = useState("");
	const inputRef = useRef(null);

	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!input.trim()) return;

		addProduct(input.trim());
		setInput("");
		inputRef.current?.focus();
	};

	return (
		<form onSubmit={handleSubmit} className="product__form">
			<input
				ref={inputRef}
				type="text"
				placeholder="Add product"
				value={input}
				onChange={(e) => setInput(e.target.value)}
			/>
			<button className="product__add-btn">Add</button>
		</form>
	);
}

export default ProductForm;
