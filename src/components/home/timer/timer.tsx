import { useState } from "react";
import TimerCounter from "./timer-counter";

function Timer() {
	const [show, setShow] = useState(false);

	function handleShowTimer() {
		setShow(!show);
	}

	return (
		<div className="flex flex-col justify-center items-center gap-10 shadow-2xl rounded-2xl p-10">
			<header className="font-extrabold text-2xl text-blue-950">
				Timer section
			</header>
			<button onClick={handleShowTimer} className="border p-2">
				{show ? "hide" : "show"}
			</button>
			{show && <TimerCounter />}
		</div>
	);
}

export default Timer;
