import { useEffect, useState } from "react";
import { getWeeklys } from "../services/weeklysService.js";

export default function HomePage() {
	const [loading, setLoading] = useState(true);
	const [allTickers, setAllTickers] = useState([]);

	useEffect(() => {
		setLoading(true);

		async function loadDashboard() {
			try {
				const data = await getWeeklys();
				const uniqueRatings = [...new Set(data.map((q) => q.rating))].sort();

				console.log(data);
				console.log(uniqueRatings);
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		}

		loadDashboard();
	}, []);

	if (loading) {
		return (
			<main className="container-fluid px-3 px-md-4 py-4 py-md-5">
				Loading Tickers...
			</main>
		);
	}

	return (
		<main className="container-fluid px-3 px-md-4 py-4 py-md-5">
			<div className="card">
				<div className="card-header fs-4 fw-semibold">
					<i className="bi bi-funnel-fill me-2"></i>Filter
				</div>
				<div className="card-body">
					<select
						class="form-select form-select-lg mb-3"
						aria-label="Stock Ticker Ratings"
					>
						<option selected>Pick Analyst Rating</option>
						<option value="1">One</option>
						<option value="2">Two</option>
						<option value="3">Three</option>
					</select>
				</div>
			</div>
		</main>
	);
}
