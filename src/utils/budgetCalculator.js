export function calculateBudget(totalBudget) {
  const distribution = {
    accommodation: 0.35,
    transportation: 0.25,
    food: 0.2,
    activities: 0.15,
    extra: 0.05,
  };

  return Object.entries(distribution).map(([category, percentage]) => ({
    category,
    percentage: percentage * 100,
    amount: Number((totalBudget * percentage).toFixed(2)),
  }));
}
