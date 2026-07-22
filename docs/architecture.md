# Architecture (demo doc)

Driftwood's front end is a single React app (`src/App.jsx`) that calls a stubbed
API client (`src/api/client.js`). Money values are always passed around as
integer cents and formatted for display with `src/utils/formatCurrency.js`.
