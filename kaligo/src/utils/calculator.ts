export function getDancersMultiplier(dancersCount: number): number {
  if (dancersCount <= 2) return 1.0;
  return Number((1 + (dancersCount - 2) * 0.15).toFixed(2));
}

export function formatPrice(amount: number): string {
  return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
}

export function calculateEstimate(params: {
  showsBaseSum: number;
  showsCount: number;
  dancersCount: number;
  welcomeHourlyRate: number;
  welcomeHours: number;
  distanceKm: number;
}) {
  const dancersMultiplier = getDancersMultiplier(params.dancersCount);
  const showsSubtotal = Math.round(params.showsBaseSum * dancersMultiplier);
  const welcomeSubtotal = params.welcomeHourlyRate * params.welcomeHours;
  const transferCost = params.distanceKm * 150;

  const rawTotal = showsSubtotal + welcomeSubtotal + transferCost;
  const discount = params.showsCount >= 2 ? Math.round(rawTotal * 0.1) : 0;
  const finalTotal = rawTotal - discount;

  return {
    dancersMultiplier,
    showsSubtotal,
    welcomeSubtotal,
    transferCost,
    discount,
    finalTotal,
  };
}