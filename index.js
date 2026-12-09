import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getConnection } from "./database/connection.js";
import weeklysRouter from "./routes/weeklys.js";

const app = express();
const PORT = process.env.PORT || 3000;

const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());

// API endpoints
app.get("/api/health", (req, res) => {
	res.json({
		application: "EarthBased Solutions Correlator",
		status: "healthy",
	});
});

// Settings Route
app.use("/api/weeklys", weeklysRouter);

// Serve the compiled React frontend
app.use(express.static(path.join(__dirname, "dist")));

// Return JSON for unrecognized API endpoints
app.use("/api", (req, res) => {
	res.status(404).json({
		error: "API endpoint not found",
	});
});

// Allow React Router to handle frontend routes
app.get("/{*splat}", (req, res) => {
	res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// Allow React Router to handle frontend routes
app.listen(PORT, "0.0.0.0", () => {
	console.log(`Finance Project server running on port ${PORT}`);
});
