import AdviceGenerator from './components/AdviceGenerator';

function App() {
	return (
		<main className="min-h-screen bg-blue-900 flex flex-col items-center justify-center p-4 text-white font-sans ">
			<AdviceGenerator />

			<div className="attribution">
				Challenge by{' '}
				<a href="https://www.frontendmentor.io?ref=challenge" target="_blank">
					Frontend Mentor
				</a>
				. Coded by <a href="#">nathan-the-dev</a>.
			</div>
		</main>
	);
}

export default App;
