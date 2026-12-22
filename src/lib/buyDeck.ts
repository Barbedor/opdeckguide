import products from "./tcgplayerProducts.json";
import { getAffiliateCard } from "./affiliateCards";

const productIds: Record<string, string> = products;
const massEntryTrackingUrl = "https://partner.tcgplayer.com/rEZ41B";

export function getBuyDeckLink(cards: { code: string; count: number }[]) {
	const quantities = new Map<string, number>();
	for (const card of cards) {
		quantities.set(card.code, (quantities.get(card.code) ?? 0) + card.count);
	}
	let total = 0;
	const items: string[] = [];
	for (const [code, count] of quantities) {
		const id = productIds[code];
		const price = getAffiliateCard(code)?.price;
		if (!id || !price) return null;
		const amount = Number(price.replace(/[^\d.]/g, ""));
		if (!Number.isFinite(amount) || amount <= 0) return null;
		total += amount * count;
		items.push(`${count}-${id}`);
	}
	if (!items.length) return null;
	const destination = new URL("https://www.tcgplayer.com/massentry");
	destination.searchParams.set("c", items.join("||"));
	destination.searchParams.set("productline", "One Piece Card Game");
	const tracking = new URL(massEntryTrackingUrl);
	tracking.searchParams.set("u", destination.toString());
	return { url: tracking.toString(), total: total.toFixed(2) };
}
