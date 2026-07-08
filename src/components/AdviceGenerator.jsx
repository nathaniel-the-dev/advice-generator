import { useEffect, useState } from 'react';

const AdviceGenerator = () => {
	const [adviceId, setAdviceId] = useState('');
	const [advice, setAdvice] = useState(null);

	async function fetchAdvice() {
		const res = await fetch('https://api.adviceslip.com/advice');
		const data = await res.json();

		if (!data?.slip) return;

		setAdviceId(data.slip.id);
		setAdvice(data.slip.advice);
	}

	useEffect(() => {
		fetchAdvice();
	}, []);

	return (
		<article className="rounded-lg shadow-lg shadow-blue-950 p-6 bg-blue-600">
			<p>Advice #{adviceId}</p>

			<blockquote>
				<p>{advice}</p>
			</blockquote>

			<div>
				<img src="/images/pattern-divider-desktop.svg" alt="" />
			</div>

			<button className="bg-green-300 p-6 rounded-full cursor-pointer" onClick={fetchAdvice} aria-label="Get New Advice">
				<img src="/images/icon-dice.svg" alt="" />
			</button>
		</article>
	);
};
export default AdviceGenerator;
