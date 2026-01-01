import { useState } from "react";

function Counter() {
	const [counter, setCounter] = useState(0);
	function plusCounter() {
		setCounter((prev) => prev + 1);
	}
	function minusCounter() {
		if (counter > 0) {
			setCounter((prev) => prev - 1);
		}
	}
	return (
		<div className="flex flex-col justify-center items-center gap-10 shadow-2xl rounded-2xl p-10">
			<header className="font-extrabold text-2xl text-blue-950">
				counter section
			</header>
			<div className="flex items-center">
				<button
					className="w-10 h-10 flex justify-center items-center text-white bg-blue-600 p-2 rounded-full"
					onClick={plusCounter}
				>
					+
				</button>
				<span className="flex justify-center items-center p-2">{counter}</span>
				<button
					className="w-10 h-10 flex justify-center items-center text-white bg-blue-600 p-2 rounded-full"
					onClick={minusCounter}
				>
					-
				</button>
			</div>
		</div>
	);
}

export default Counter;
