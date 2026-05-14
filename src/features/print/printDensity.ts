export type PrintDensity = 'low' | 'standard' | 'emotional';

export function applyPrintDensity(density: PrintDensity): void {
  document.documentElement.dataset.printDensity = density;
}
