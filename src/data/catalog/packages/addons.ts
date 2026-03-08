import type { PackageAddonRecord } from './base'
import { legacyPackages } from './records'

export const packageAddons: PackageAddonRecord[] = legacyPackages.flatMap((pkg) =>
  (pkg.addOnGroups ?? []).flatMap((group, groupIndex) =>
    group.items.map((item, itemIndex) => ({
      id: item.id,
      packageId: pkg.id,
      groupTitle: group.title,
      name: item.name,
      addPriceMMK: item.addPriceMMK ?? null,
      note: item.note,
      sortOrder: groupIndex * 100 + itemIndex,
    })),
  ),
)
