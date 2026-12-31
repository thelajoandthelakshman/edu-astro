// Works out what the bundle step should say for a set of chosen courses.
// result.price is null when the price has not been confirmed.
export function describe(chosen, courses, bundles) {
  const picked = courses.filter((c) => chosen.includes(c.id));
  const separate = picked.reduce((sum, c) => sum + c.price, 0);
  if (picked.length === 0) return { state: 'empty', picked, separate };
  if (picked.length === 1) return { state: 'single', picked, separate, price: picked[0].price };
  const match = bundles.find(
    (b) => b.courses.length === picked.length && b.courses.every((id) => chosen.includes(id)),
  );
  if (!match) return { state: 'unavailable', picked, separate };
  return { state: 'bundle', picked, separate, price: match.price };
}

export const rupees = (n) => '₹' + n.toLocaleString('en-IN');
