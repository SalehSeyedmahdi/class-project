import Counter from "./counter/counter";
import InputFocus from "./input-focus/input-focus";

function Home() {
	return (
		<div className="flex flex-col justify-center items-center gap-20">
			<Counter />
			<InputFocus />
		</div>
	);
}

export default Home;
