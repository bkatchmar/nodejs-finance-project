import { useEffect, useState } from "react";
import { getWeeklys } from "../services/weeklysService.js";

export default function HomePage() {
	const PAGE_SIZE = 25;
	const CURRENCT_FORMATTER = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
	});

	const [loading, setLoading] = useState(true);
	const [allTickers, setAllTickers] = useState([]);
	const [displayedTickers, setSisplayedTickers] = useState([]);

	const [allRatings, setAllRatings] = useState([]);
	const [selectedRating, setSelectedRating] = useState("");

	const [totalPageCount, setTotalPageCount] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);

	useEffect(() => {
		setLoading(true);

		async function loadDashboard() {
			try {
				const data = await getWeeklys();
				const uniqueRatings = [...new Set(data.map((q) => q.rating))].sort();

				setAllTickers(data);
				setAllRatings(uniqueRatings);
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		}

		loadDashboard();
	}, []);

	function changeRating(event) {
		setSelectedRating(event.target.value);

		let newset = allTickers
			.filter((t) => t.rating === event.target.value)
			.sort((a, b) => a.price - b.price);

		const totalPages = Math.ceil(newset.length / PAGE_SIZE);

		setSisplayedTickers(newset);
		setTotalPageCount(totalPages);
		setCurrentPage(1);
		console.log(newset);
	}

	function isThisIndexWithinSelectedPaginationRange(
		currentIndex,
		selectedPageIndex,
	) {
		const minimumIndex = (selectedPageIndex - 1) * PAGE_SIZE;
		const maximumIndex = selectedPageIndex * PAGE_SIZE;

		return currentIndex >= minimumIndex && currentIndex < maximumIndex;
	}

	if (loading) {
		return (
			<main className="container-fluid px-3 px-md-4 py-4 py-md-5">
				Loading Tickers...
			</main>
		);
	}

	return (
		<main className="container-fluid px-3 px-md-4 py-4 py-md-5">
			<div className="card mb-3">
				<div className="card-header fs-4 fw-semibold">
					<i className="bi bi-funnel-fill me-2"></i>Filter
				</div>
				<div className="card-body">
					<select
						className="form-select form-select-lg mb-3"
						aria-label="Stock Ticker Ratings"
						value={selectedRating}
						onChange={changeRating}
					>
						<option value="">Pick Analyst Rating</option>
						{allRatings.map((rating, i) => (
							<option value={rating} key={`rating-${i}`}>
								{rating}
							</option>
						))}
					</select>
				</div>
			</div>
			<div className="card">
				<div className="card-header fs-4 fw-semibold">
					<i className="bi bi-graph-up-arrow me-2"></i>Tickers
				</div>
				<div className="card-body">
					<div className="border rounded-3 overflow-auto">
						<table className="table table-striped mb-0">
							<thead>
								<tr>
									<th scope="col">Ticker</th>
									<th scope="col">Name</th>
									<th scope="col">Sample Price</th>
									<th scope="col">Cost Of 1 Option</th>
									<th scope="col">Rating</th>
								</tr>
							</thead>
							<tbody>
								{displayedTickers.map(
									(tickerData, tIndex) =>
										isThisIndexWithinSelectedPaginationRange(
											tIndex,
											currentPage,
										) && (
											<tr key={tickerData.symbol}>
												<td>{tickerData.symbol}</td>
												<td>{tickerData.name}</td>
												<td>{CURRENCT_FORMATTER.format(tickerData.price)}</td>
												<td>
													{CURRENCT_FORMATTER.format(
														tickerData.singleOptionAmount,
													)}
												</td>
												<td>{tickerData.rating}</td>
											</tr>
										),
								)}
							</tbody>
							<tfoot>
								<tr>
									<td colSpan={5} className="text-center">
										<div
											className="btn-group"
											role="group"
											aria-label="Basic example"
										>
											{Array.from({ length: totalPageCount }, (_, index) => (
												<button
													type="button"
													className={
														index + 1 === currentPage
															? "btn btn-primary active"
															: "btn btn-primary"
													}
													key={`btn-${index}`}
													onClick={() => setCurrentPage(index + 1)}
												>
													{index + 1}
												</button>
											))}
										</div>
									</td>
								</tr>
							</tfoot>
						</table>
					</div>
				</div>
			</div>
		</main>
	);
}
