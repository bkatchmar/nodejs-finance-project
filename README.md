# Node.js Finance Project

A full-stack finance application for identifying securities with weekly options and enriching them with market prices and analyst consensus ratings.

## Project status

Backend data retrieval and initial frontend screening are implemented. The weekly options endpoint downloads the CBOE report and retrieves Yahoo Finance quotes in bulk; an individual ticker endpoint is also available. The React dashboard loads the complete dataset, filters by analyst rating, sorts by ascending price and displays 25 records per page. USD currency formatting is the latest presentation update. Database persistence, caching and additional financial analysis remain planned.

## Technology stack

- Node.js and Express (ES modules)
- React, Vite, Bootstrap and Bootstrap Icons (dashboard and application scaffold)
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
        "singleOptionAmount": 10722,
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
| `singleOptionAmount` | number | `regularMarketPrice * 100`; indicative market value of 100 underlying shares, not the option premium or actual cash-secured put collateral. |
| `symbol` | string | Yahoo Finance ticker symbol. |
| `name` | string | Yahoo Finance `longName`; defaults to an empty string if null or undefined. |
| `rating` | string | Yahoo Finance `averageAnalystRating`, with a leading numeric score removed and text converted to uppercase; defaults to `N/A` if null or undefined. |

Price, symbol and type are passed through without explicit fallback values; undefined properties are omitted during JSON serialization. If the price is unavailable and the calculation produces `NaN`, `singleOptionAmount` serializes as `null`.

### `GET /api/weeklys/:ticker`

Retrieves a quote for an individual ticker. The route uppercases the URL parameter and passes a one-element ticker array to Yahoo Finance. It returns an array with the same response fields as the bulk endpoint (normally one record when a matching quote is returned).

```text
http://localhost:3000/api/weeklys/AAPL
```

This endpoint does not download the CBOE report or verify that the requested ticker offers weekly options. It is a general single-symbol quote lookup under the weeklys route.

### Data retrieval workflow

1. Download the public [CBOE List of Available Weekly Options CSV](https://www.cboe.com/available_weeklys/get_csv_download/) using native `fetch()`.
2. Parse the report using `csv-parse/sync` as arrays of fields, without inferred headers. Allow inconsistent column counts because the report contains non-tabular introductory rows.
3. Retain records containing exactly two fields and map them to symbol and name objects.
4. Extract the ticker symbols and pass them to `yahooFinance.quote(tickers)` in one bulk library invocation.
5. Map the returned quotes to the six response fields, calculate the indicative value of 100 shares and normalize analyst ratings.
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

Both current routes return HTTP `500` if downloading, parsing or quote retrieval throws an exception. The existing error message is:

```json
{
    "error": "Failed to retrieve settings"
}
```

The underlying exception is logged in the server terminal. The message is inherited from earlier scaffolding and should eventually be renamed to `Failed to retrieve weekly options`.

## React dashboard

The main dashboard is implemented in `client/src/pages/HomePage.jsx`. API access is provided by `getWeeklys()` in `client/src/services/weeklysService.js`.

### Loading and filtering

- Load the bulk endpoint on component mount and retain the full dataset (over 600 records in observed development usage) in `allTickers` state.
- Display a loading message until the request completes.
- Derive the available rating options using `Set` and sort them alphabetically.
- Use a controlled Bootstrap select to display one analyst rating at a time. The initial empty selection shows no ticker rows.
- Filter the in-memory dataset by the selected rating and sort matching records by ascending numeric price.
- Reset the current page to 1 whenever the rating changes.

Filtering, sorting and pagination operate on client-side data without further API requests. React development StrictMode, if enabled, may trigger an additional effect setup and duplicate initial requests; this extra cycle is development-only.

### Pagination

The page size is currently fixed at 25. The total page count is calculated from the filtered collection:

```javascript
const totalPages = Math.ceil(newset.length / PAGE_SIZE);
```

Page numbers are one-based, while collection indices are zero-based. The row-rendering helper uses an inclusive lower bound and exclusive upper bound:

```javascript
function isThisIndexWithinSelectedPaginationRange(
    currentIndex,
    selectedPageIndex,
) {
    const minimumIndex = (selectedPageIndex - 1) * PAGE_SIZE;
    const maximumIndex = selectedPageIndex * PAGE_SIZE;

    return currentIndex >= minimumIndex && currentIndex < maximumIndex;
}
```

The table footer uses a cell spanning all five columns (`colSpan={5}`) and a centered Bootstrap button group. Page buttons set `currentPage` to `index + 1`; the selected button uses the active class. The current implementation checks each filtered record during rendering but creates table rows only for the selected page.

Pagination is reported working in development. Formal boundary testing is still outstanding. Suggested cases:

| Filtered records | Expected pages | Expected rows on last page |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 1 | 1 |
| 24 | 1 | 24 |
| 25 | 1 | 25 |
| 26 | 2 | 1 |
| 50 | 2 | 25 |
| 51 | 3 | 1 |

Also verify that indices 24 and 25 appear on different pages, no records are skipped or duplicated across consecutive pages, and changing ratings resets the page selection.

### Table presentation and currency formatting

The dashboard uses Bootstrap cards, icons, a striped table and a horizontally scrollable table container. The five visible columns are Ticker, Name, Sample Price, Cost Of 1 Option and Rating. The Cost Of 1 Option label currently refers to the indicative value of 100 shares, not an actual option contract price.

The latest currency-formatting approach uses the native JavaScript formatter, declared outside the React component:

```javascript
const currencyFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});
```

```jsx
<td>{currencyFormatter.format(tickerData.price)}</td>
<td>{currencyFormatter.format(tickerData.singleOptionAmount)}</td>
```

For example, `107.22` displays as `$107.22` and `10722` as `$10,722.00`. Formatting affects presentation only; the underlying values remain numeric for sorting and filtering. Bootstrap `text-end` is available for optional right alignment. Missing or non-finite values should eventually be handled explicitly, and the USD formatter assumes the quoted values are denominated in USD.

## Data sources and limitations

- CBOE supplies the weekly options universe; Yahoo Finance supplies quotes and analyst ratings through the unofficial `yahoo-finance2` package.
- The current parser assumes two-field CSV rows represent securities. Changes to the CBOE report may require additional validation.
- Only quotes actually returned by Yahoo Finance appear in the response. Missing or unmatched symbols are not reconciled against the original list.
- Each endpoint request retrieves external data again (the bulk endpoint fetches CBOE and Yahoo Finance; the individual endpoint fetches Yahoo Finance). Caching, explicit batching, retry handling and rate-limit management are not currently implemented in the route.
- Prices may be delayed or unavailable. Analyst ratings may be missing and are not guarantees of future performance.
- External endpoints may change; review applicable data-use terms before redistribution or commercial deployment.

## Potential next steps

- Validate symbols and identify missing quotes.
- Verify pagination boundaries and filter-change behavior; add automated tests.
- Add price-range filtering and additional screening criteria as needed.
- Handle missing prices and empty/error states explicitly in the dashboard.
- Consider clarifying the `singleOptionAmount` field and table heading to distinguish 100-share market value from option premium or collateral.
- Persist retrieved data and refresh timestamps in MySQL.
- Introduce caching and controlled refresh intervals to reduce external requests.
- Add tests for CSV parsing, rating normalization and error handling.
- Separate external data retrieval into backend service modules as the project grows.

## Repository hygiene

The project now uses `.gitignore` to exclude dependencies, build output, local environment files, logs and HTTP scratch files while retaining `.env.example`. Previously tracked ignored files must be removed from the Git index separately; ignoring them does not erase earlier commits. Never commit credentials.
