import { GiftData } from "@/types/gift";
import { defaultGift } from "./defaultGift";

export const gifts: Record<string, GiftData> = {
  "for-you": defaultGift,
};

export function getGiftData(slug: string): GiftData | null {
  return gifts[slug] || defaultGift;
}
