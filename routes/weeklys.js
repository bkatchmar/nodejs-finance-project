import { Router } from "express";
import { parse } from "csv-parse/sync";

const WEEKLY_FILE = "https://www.cboe.com/available_weeklys/get_csv_download/";
const router = Router();

router.get("/", async (req, res) => {
	try {
		const response = await fetch(WEEKLY_FILE);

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

		res.json(returnedRecords);
	} catch (error) {
		console.error("Failed to retrieve settings:", error.code);

		res.status(500).json({
			error: "Failed to retrieve settings",
		});
	} finally {
	}
});

export default router;
