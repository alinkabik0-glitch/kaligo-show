import { describe, expect, it } from 'vitest';
import { calculateEstimate, formatPrice, getDancersMultiplier } from './calculator';

describe('calculator utils', () => {
  it('возвращает коэффициент 1.0 для 2 и меньше артисток и масштабирует состав', () => {
    expect(getDancersMultiplier(2)).toBe(1.0);
    expect(getDancersMultiplier(4)).toBe(1.3);
  });

  it('считает смету для 1 номера без скидки', () => {
    const result = calculateEstimate({
      showsBaseSum: 24000,
      showsCount: 1,
      dancersCount: 2,
      welcomeHourlyRate: 0,
      welcomeHours: 1,
      distanceKm: 0,
    });

    expect(result.dancersMultiplier).toBe(1.0);
    expect(result.showsSubtotal).toBe(24000);
    expect(result.discount).toBe(0);
    expect(result.finalTotal).toBe(24000);
  });

  it('учитывает welcome-зону, трансфер и скидку 10% от 2 номеров', () => {
    const result = calculateEstimate({
      showsBaseSum: 45000,
      showsCount: 2,
      dancersCount: 2,
      welcomeHourlyRate: 5000,
      welcomeHours: 2,
      distanceKm: 10,
    });

    // showsSubtotal: 45000, welcomeSubtotal: 10000, transferCost: 1500 -> rawTotal: 56500
    // discount 10%: 5650 -> finalTotal: 50850
    expect(result.welcomeSubtotal).toBe(10000);
    expect(result.transferCost).toBe(1500);
    expect(result.discount).toBe(5650);
    expect(result.finalTotal).toBe(50850);
  });

  it('форматирует сумму в рублях', () => {
    const formatted = formatPrice(24000);
    expect(formatted).toContain('24');
    expect(formatted).toContain('₽');
  });
});