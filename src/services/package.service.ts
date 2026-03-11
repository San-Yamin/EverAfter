import { createRecords, queryByCondition } from "./appcube/objectApi";

const OBJECTS = {
  shop: "Shop",
  package: "Package",
  packageAddOns: "PackageAddOns",
} as const;

export type CreatePackageInput = {
  packageId: string;
  shopId: string;
  categoryId: string;
  packageType: "SERVICE" | "PRODUCT" | "TRAVEL";
  title: string;
  tagline?: string;
  description: string;
  aboutService?: string;
  basePriceMMK: number;
  minPriceMMK?: number;
  maxPriceMMK?: number;
  guestRange?: string;
  durationLabel?: string;
  durationMinutes?: number;
  durationDays?: number;
  durationNights?: number;
  locationText?: string;
  heroImages: string[] | string;
  includesText?: string;
  purchaseMode?: "PURCHASE" | "RENT" | "BOTH";
  priceUnit?: string;
  active?: boolean;
  featured?: boolean;
};

export type CreatePackageAddOnInput = {
  addOnId: string;
  packageId: string;
  groupTitle: string;
  addOnName: string;
  description?: string;
  addPriceMMK: number;
  freeAddOn?: boolean;
  active?: boolean;
  sortOrder?: number;
};

function normalizeHeroImages(value: string[] | string): string[] | string {
  if (Array.isArray(value)) return value;
  return value;
}