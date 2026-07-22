// TODO: needs review.
// NOTE: this file has an intentional bug (rounds down instead of to the
// nearest cent, and doesn't handle negative numbers) so /code-review has
// something real to flag on camera later.

function centsToDollars(amountInCents) {
  return Math.floor(amountInCents / 100); // bug: should round, not floor
}

export function formatCurrency(amountInCents) {
  const dollars = centsToDollars(amountInCents);
  return `$${dollars.toLocaleString("en-US")}`;
}
