# Node.js Finance Project

A full-stack finance application for identifying securities with weekly options and enriching them with market prices and analyst consensus ratings.

## Project status

Initial backend data retrieval is implemented. The weekly options endpoint downloads the CBOE report and retrieves Yahoo Finance quotes in bulk. Database persistence, frontend screening and additional financial analysis are not yet implemented.

## Technology stack

- Node.js and Express (ES modules)
- React, Vite and Bootstrap (application scaffold)
- MySQL (planned persistence)
- `csv-parse` — CSV parsing
- `yahoo-finance2` — market quotes and analyst ratings

## Local development

From the repository root, install the dependencies:

```powershell
npm install
```

If the data retrieval packages are not already installed:

```powershell
npm install csv-parse yahoo-finance2
```

Start the backend:

```powershell
npm run dev:server
```

Start the React development server in a separate terminal when needed:

```powershell
npm run dev:client
```

These commands follow the shared application starter. See `START-HERE.md` for environment configuration, build and hosting instructions.

## API reference

### `GET /api/weeklys`

Returns an array of securities from the CBOE weekly options list for which Yahoo Finance returns quotes.

Local endpoint:

```text
http://localhost:3000/api/weeklys
```

Example successful response (`200 OK`), using a development sample rather than a live quote:

```json
[
    {
        "type": "EQUITY",
        "price": 107.22,
        "symbol": "AKAM",
        "name": "Akamai Technologies, Inc.",
        "rating": "BUY"
    }
]
```

| Field | Type | Source / description |
| --- | --- | --- |
| `type` | string | Yahoo Finance `quoteType`, e.g. `EQUITY` or `ETF`. |
| `price` | number | Yahoo Finance `regularMarketPrice`; latest available regular-session price, not necessarily a completed session's close during trading hours. |
| `symbol` | string | Yahoo Finance ticker symbol. |
| `name` | string | Yahoo Finance `longName`; defaults to an empty string if null or undefined. |
| `rating` | string | Yahoo Finance `averageAnalystRating`, with a leading numeric score removed and text converted to uppercase; defaults to `N/A` if null or undefined. |

Price, symbol and type are passed through without explicit fallback values; undefined properties are omitted during JSON serialization.

### Data retrieval workflow

1. Download the public [CBOE List of Available Weekly Options CSV](https://www.cboe.com/available_weeklys/get_csv_download/) using native `fetch()`.
2. Parse the report using `csv-parse/sync` as arrays of fields, without inferred headers. Allow inconsistent column counts because the report contains non-tabular introductory rows.
3. Retain records containing exactly two fields and map them to symbol and name objects.
4. Extract the ticker symbols and pass them to `yahooFinance.quote(tickers)` in one bulk library invocation.
5. Map the returned quotes to the five response fields and normalize analyst ratings.
6. Return the resulting array as JSON.

The route implementation is in `routes/weeklys.js`.

### Analyst ratings

Possible normalized values include `STRONG BUY`, `BUY`, `HOLD`, `UNDERPERFORM` and `N/A`. This is an illustrative list, not a fixed enumeration or a guarantee of the values returned by Yahoo Finance. ETFs and other securities without an analyst consensus may return `N/A`.

To inspect the actual distinct ratings returned by the current dataset during development:

```javascript
const uniqueRatings = [...new Set(pairedData.map(q => q.rating))].sort();
console.log(uniqueRatings);
```

### Error response

The current route returns HTTP `500` if downloading, parsing or quote retrieval throws an exception. The existing error message is:

```json
{
    "error": "Failed to retrieve settings"
}
```

The underlying exception is logged in the server terminal. The message is inherited from earlier scaffolding and should eventually be renamed to `Failed to retrieve weekly options`.

## Data sources and limitations

- CBOE supplies the weekly options universe; Yahoo Finance supplies quotes and analyst ratings through the unofficial `yahoo-finance2` package.
- The current parser assumes two-field CSV rows represent securities. Changes to the CBOE report may require additional validation.
- Only quotes actually returned by Yahoo Finance appear in the response. Missing or unmatched symbols are not reconciled against the original list.
- Each endpoint request retrieves external data again. Caching, explicit batching, retry handling and rate-limit management are not currently implemented in the route.
- Prices may be delayed or unavailable. Analyst ratings may be missing and are not guarantees of future performance.
- External endpoints may change; review applicable data-use terms before redistribution or commercial deployment.

## Potential next steps

- Validate symbols and identify missing quotes.
- Add price and analyst-rating filters to the React interface.
- Persist retrieved data and refresh timestamps in MySQL.
- Introduce caching and controlled refresh intervals to reduce external requests.
- Add tests for CSV parsing, rating normalization and error handling.
- Separate external data retrieval into backend service modules as the project grows.
