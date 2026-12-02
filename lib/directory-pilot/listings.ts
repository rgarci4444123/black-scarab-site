import type { ShopPreview } from "@/app/precision-manufacturing/shop-intake";
import type { TalentProfile } from "@/app/talent/talent-data";

// Use the submission ID for a stable listing reference. Keep contact emails in the inbox.
export const approvedTalent: TalentProfile[] = [];
const shops: ShopPreview[] = [];

export const approvedShops = shops.map(({ company, ...story }) => ({
  ...story,
  company: { ...company, storyHref: `/precision-manufacturing/shops/${company.slug}` },
}));

export function approvedShop(id: string) {
  return approvedShops.find(({ company }) => company.slug === id);
}

export function findApprovedTalent(id: string) {
  return approvedTalent.find((profile) => profile.id === id);
}
