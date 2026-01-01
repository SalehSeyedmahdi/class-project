import Counter from "./counter/counter";
import InputFocus from "./input-focus/input-focus";
import Timer from "./timer/timer";

function Home() {
	return (
		<div className="flex flex-col justify-center items-center gap-20">
			<Counter />
			<InputFocus />
			<Timer />
		</div>
	);
}

export default Home;
