# Known issues

## Currency formatting rounds down instead of to the nearest cent

`src/utils/formatCurrency.js` uses `Math.floor` to convert integer cents to
dollars, so amounts get truncated down instead of rounded (e.g. 1099 cents
displays as $10 instead of the correctly rounded value). It also doesn't
handle negative amounts.

Tracked here as a demo target; not fixed in this branch.
