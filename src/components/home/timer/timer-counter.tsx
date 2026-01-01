import { useEffect, useState } from "react";

function TimerCounter() {
	const [counter, setCounter] = useState(0);
	useEffect(() => {
		const count = setInterval(() => {
			console.log("salam");

			setCounter((prev) => prev + 1);
		}, 1000);
		return () => {
			clearInterval(count);
		};
	}, []);
	return (
		<div className="flex justify-center items-center shadow-2xl rounded-md p-4">
			{counter}
		</div>
	);
}

export default TimerCounter;
