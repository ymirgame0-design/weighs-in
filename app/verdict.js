// The honest half of the board: for each deal, decide whether the markdown is real and say what proved it.
//
// A store's own "was" price is a claim, not evidence. So the verdict never trusts it alone. It looks for a second
// witness first: the same product at another store (the `key`), which turns a claim into a comparison. Only when no
// other store carries the item does it fall back to the markdown's size, and it says so when it does.

// How much of the usual price is gone, in percent. Rounded to whole percent: a shopper reads 37%, not 36.94%.
export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

// Every deal selling the same product, cheapest first. Empty when the product is sold at one store only.
export function peers(deal, deals) {
  return deals
    .filter((other) => other.key === deal.key && other.id !== deal.id)
    .sort((a, b) => a.price - b.price);
}

function money(value) {
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

// The verdict for one deal, given the whole board it sits on.
// `grade` is one of: record (a low no peer beats), strong, fair, routine, inflated.
// `evidence` is a sentence a shopper can check, naming the numbers it came from.
export function verdict(deal, deals) {
  const off = discountPercent(deal);
  const others = peers(deal, deals);
  const cheaper = others.filter((other) => other.price < deal.price);
  const cheapest = others.length ? others[0] : null;

  // Second witness: another store sells it too, so "was" can be compared against a live price instead of a claim.
  if (cheapest) {
    if (cheaper.length === 0) {
      const gap = cheapest.was ? Math.round(((cheapest.price - deal.price) / cheapest.price) * 100) : 0;
      const best = gap > 0
        ? `lowest of ${others.length + 1} stores, ${gap}% under ${cheapest.store} at ${money(cheapest.price)}`
        : `matches ${cheapest.store} at ${money(cheapest.price)}, the lowest of ${others.length + 1} stores`;
      return { grade: off >= 30 ? 'record' : 'strong', off, evidence: best };
    }
    return {
      grade: 'routine',
      off,
      evidence: `${money(cheaper[0].price)} at ${cheaper[0].store} beats this by ${money(deal.price - cheaper[0].price)}`,
    };
  }

  // No second store carries it. Now the markdown's size is all there is, and a raised list price makes it suspect.
  if (deal.listRaised) {
    return {
      grade: 'inflated',
      off,
      evidence: `no second store to check against, and the source says this list price was raised this year, so part of the ${off}% is the raise`,
    };
  }
  if (off >= 45) return { grade: 'strong', off, evidence: `${off}% off, and no second store carries it to undercut the claim` };
  if (off >= 20) return { grade: 'fair', off, evidence: `${off}% off a single-store listing` };
  if (off > 0) return { grade: 'routine', off, evidence: `only ${off}% off, the size a sale carries all year` };
  return { grade: 'inflated', off: 0, evidence: 'listed with no markdown at all' };
}

// The order the board ranks by: real records first, then strength, then how big the markdown is.
const WEIGHT = { record: 5, strong: 4, fair: 3, routine: 2, inflated: 1 };

export function byWorth(a, b) {
  return WEIGHT[b.verdict.grade] - WEIGHT[a.verdict.grade] || b.verdict.off - a.verdict.off;
}
