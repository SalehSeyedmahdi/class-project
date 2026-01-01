import { ChangeEvent, useEffect, useRef } from "react";

function InputFocus() {
	const prevRef = useRef("");
	const inputRef = useRef<HTMLInputElement>(null);
	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.focus();
		}
	}, []);
	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		prevRef.current = event.target.value;
	}
	return (
		<div>
			<input
				type="text"
				ref={inputRef}
				onChange={handleChange}
				className="border rounded-xl p-2"
			/>
			<div>previous value: {prevRef.current}</div>
		</div>
	);
}

export default InputFocus;
