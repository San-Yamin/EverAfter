import type { Package } from '../../../types/catalog'
import { bridalBeautyPackages } from './bridal-beauty'
import { cateringCakePackages } from './catering-cake'
import { clothingFashionPackages } from './clothing-fashion'
import { decorationFloralPackages } from './decoration-floral'
import { entertainmentHostingPackages } from './entertainment-hosting'
import { healthFitnessPackages } from './health-fitness'
import { honeymoonPackages } from './honeymoon'
import { invitationPackages } from './invitations'
import { jewelryPackages } from './jewelry'
import { photographyPackages } from './photography'
import { transportationPackages } from './transportation'
import { venuePackages } from './venue'

const normalizePackage = (pkg: {
  id: string
  shopId: string
  categoryId: string
  template: 'SERVICE' | 'PRODUCT' | 'TRAVEL'
  title: string
  tagline: string
  verified: boolean
  vendorName: string
  heroImages: string[]
  priceMMK: number | null
  location?: string
  duration?: string
  guestRange?: string
  includesGroups: { title: string; items: string[] }[]
  addOnGroups: {
    title: string
    items: { id: string; name: string; addPriceMMK: number | null }[]
  }[]
  policies: Package['policies']
  reviews: Package['reviews']
  extraSections: Package['extraSections']
  ctaLabel?: string
}): Package => ({
  id: pkg.id,
  shopId: pkg.shopId,
  categoryId: pkg.categoryId,
  template: pkg.template,
  title: pkg.title,
  tagline: pkg.tagline,
  verified: pkg.verified,
  vendorName: pkg.vendorName,
  heroImages: pkg.heroImages,
  priceMMK: pkg.priceMMK ?? 0,
  location: pkg.location,
  duration: pkg.duration,
  guestRange: pkg.guestRange,
  includesGroups: pkg.includesGroups,
  addOnGroups: pkg.addOnGroups.map((group) => ({
    title: group.title,
    items: group.items.map((item) => ({
      id: item.id,
      name: item.name,
      addPriceMMK: item.addPriceMMK ?? 0,
    })),
  })),
  policies: pkg.policies,
  reviews: pkg.reviews,
  extraSections: pkg.extraSections,
  ctaLabel: pkg.ctaLabel,
})

export const packages: Package[] = [
  ...bridalBeautyPackages,
  ...cateringCakePackages,
  ...clothingFashionPackages,
  ...decorationFloralPackages,
  ...entertainmentHostingPackages,
  ...healthFitnessPackages,
  ...honeymoonPackages,
  ...invitationPackages,
  ...jewelryPackages,
  ...photographyPackages,
  ...transportationPackages,
  ...venuePackages,
].map(normalizePackage)

export const getPackagesByShopId = (shopId: string) => packages.filter((item) => item.shopId === shopId)

export const getPackageById = (packageId: string) => packages.find((item) => item.id === packageId) ?? null

export const getPackagesByCategory = (categoryId: string) => packages.filter((item) => item.categoryId === categoryId)
