
import {
  adToBs,
  bsToAd,
} from "@sbmdkl/nepali-date-converter";

export function convertBsToAd(bsDate: string): string {
  return bsToAd(bsDate);
}

export function convertAdToBs(adDate: string): string {
  return adToBs(adDate);
}

export function isValidDateFormat(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}
