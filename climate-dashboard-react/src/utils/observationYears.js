export const CURRENT_YEAR = new Date().getFullYear();

export function getObservationYears(firstYear = 2024) {
  return Array.from(
    { length: CURRENT_YEAR - firstYear + 1 },
    (_, index) => ({
      year: firstYear + index,
    })
  );
}