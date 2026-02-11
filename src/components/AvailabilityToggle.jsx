function AvailabilityToggle({ checked, onToggle }) {
	return (
		<button
			type="button"
			className={`product__toggle ${checked ? "on" : ""}`}
			onClick={onToggle}
			role="switch"
			aria-checked={checked}
		>
			<span className="product__toggle-thumb" />
		</button>
	);
}

export default AvailabilityToggle;
