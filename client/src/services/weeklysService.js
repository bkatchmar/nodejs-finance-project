const SETTINGS_ENDPOINT = "/api/weeklys";

// Retrieve the currently active configuration.
export async function getWeeklys() {
	const response = await fetch(SETTINGS_ENDPOINT, {
		cache: "no-store",
	});

	if (!response.ok) {
		throw new Error("Failed to retrieve settings");
	}

	return response.json();
}