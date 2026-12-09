import { Router } from "express";
import { parse } from "csv-parse/sync";
import YahooFinance from "yahoo-finance2";

const WEEKLY_FILE = "https://www.cboe.com/available_weeklys/get_csv_download/";
const router = Router();

router.get("/", async (req, res) => {
	try {
		const response = await fetch(WEEKLY_FILE);
		const yahooFinance = new YahooFinance({ suppressNotices: ["yahooSurvey"] });

		if (!response.ok) {
			throw new Error(`HTTP error: ${response.status}`);
		}

		const csv = await response.text();
		const records = parse(csv, {
			columns: false,
			skip_empty_lines: true,
			trim: true,
			bom: true,
			relax_column_count: true,
		});

		const returnedRecords = records
			.filter((row) => row.length === 2)
			.map((row) => ({
				symbol: row[0],
				name: row[1],
			}));

		// Separate the tickers
		let tickers = [];
		for (var x = 0; x < returnedRecords.length; x++) {
			tickers.push(returnedRecords[x].symbol);
		}

		// Get quotes from yahoo finance
		const quotes = await yahooFinance.quote(tickers);
		let pairedData = quotes.map((q) => ({
			type: q.quoteType,
			price: q.regularMarketPrice,
			singleOptionAmount: (q.regularMarketPrice * 100),
			symbol: q.symbol,
			name: q.longName ?? "",
			rating:
				q.averageAnalystRating
					?.replace(/^\d+(\.\d+)?\s*-\s*/, "")
					.toUpperCase() ?? "N/A",
		}));

		res.json(pairedData);
	} catch (error) {
		console.error("Failed to retrieve settings:", error.code);
		console.error(error);

		res.status(500).json({
			error: "Failed to retrieve settings",
		});
	} finally {
	}
});

router.get("/:ticker", async (req, res) => {
	const ticker = req.params.ticker.toUpperCase();

	try {
		const yahooFinance = new YahooFinance({ suppressNotices: ["yahooSurvey"] });

		const returnedRecords = [
			{
				symbol: ticker,
				name: ticker,
			},
		];

		// Separate the tickers
		let tickers = [];
		for (var x = 0; x < returnedRecords.length; x++) {
			tickers.push(returnedRecords[x].symbol);
		}

		// Get quotes from yahoo finance
		const quotes = await yahooFinance.quote(tickers);
		let pairedData = quotes.map((q) => ({
			type: q.quoteType,
			price: q.regularMarketPrice,
			singleOptionAmount: (q.regularMarketPrice * 100),
			symbol: q.symbol,
			name: q.longName ?? "",
			rating:
				q.averageAnalystRating
					?.replace(/^\d+(\.\d+)?\s*-\s*/, "")
					.toUpperCase() ?? "N/A",
		}));

		res.json(pairedData);
	} catch (error) {
		console.error("Failed to retrieve settings:", error.code);
		console.error(error);

		res.status(500).json({
			error: "Failed to retrieve settings",
		});
	} finally {
	}
});

export default router;
