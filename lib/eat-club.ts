import { Deal, EatClubResponse, RawDeal, RawRestaurant, Restaurant } from '@/types'
import { EAT_CLUB_ENDPOINT, RESTAURANTS_API_ROUTE } from './constants'
import { sanitizeImageUrl, slugify, toBool, toNumber } from './utils'

function normalizeDeal(deal: RawDeal, fallbackId: string): Deal {
	return {
		id: deal.objectId ?? fallbackId,
		discount: toNumber(deal.discount),
		dineIn: toBool(deal.dineIn),
		lightning: toBool(deal.lightning),
		start: deal.start ?? deal.open,
		end: deal.end ?? deal.close,
		qtyLeft: deal.qtyLeft === undefined ? undefined : toNumber(deal.qtyLeft),
	}
}

function normalizeRestaurant(restaurant: RawRestaurant, index: number): Restaurant {
	const id = restaurant.objectId ?? `restaurant-${index}`
	const name = (restaurant.name ?? 'Unknown Restaurant').trim()
	const deals = (restaurant.deals ?? []).map((deal, dealIndex) => normalizeDeal(deal, `${id}-deal-${dealIndex}`))

	const bestDiscount = deals.reduce((maxDiscount, deal) => Math.max(maxDiscount, deal.discount), 0)

	return {
		id,
		slug: `${slugify(name)}-${id.slice(0, 8).toLowerCase()}`,
		name,
		address: restaurant.address1 ?? '',
		suburb: restaurant.suburb ?? '',
		cuisines: restaurant.cuisines ?? [],
		imageUrl: sanitizeImageUrl(restaurant.imageLink),
		open: restaurant.open,
		close: restaurant.close,
		deals,
		bestDiscount,
	}
}

export async function fetchRestaurantsFromSource(signal?: AbortSignal): Promise<Restaurant[]> {
	// TODO: Add runtime schema validation (e.g. Zod) before normalization
	const response = await fetch(EAT_CLUB_ENDPOINT, {
		method: 'GET',
		signal,
		cache: 'no-store',
	})

	if (!response.ok) {
		throw new Error(`Failed to fetch restaurants (${response.status})`)
	}

	const payload = (await response.json()) as EatClubResponse
	const restaurants = (payload.restaurants ?? []).map(normalizeRestaurant)

	return restaurants.sort((a, b) => b.bestDiscount - a.bestDiscount)
}

export async function fetchRestaurants(signal?: AbortSignal): Promise<Restaurant[]> {
	const response = await fetch(RESTAURANTS_API_ROUTE, {
		method: 'GET',
		signal,
		cache: 'no-store',
	})

	if (!response.ok) {
		throw new Error(`Failed to fetch restaurants (${response.status})`)
	}

	return (await response.json()) as Restaurant[]
}

export function sortDealsByHighestDiscount(deals: Deal[]): Deal[] {
	return [...deals].sort((a, b) => b.discount - a.discount)
}

export function filterRestaurants(restaurants: Restaurant[], query: string): Restaurant[] {
	const normalizedQuery = query.toLowerCase().trim()

	if (!normalizedQuery) return restaurants

	return restaurants.filter((restaurant) => {
		const nameMatches = restaurant.name.toLowerCase().includes(normalizedQuery)
		const cuisinesMatch = restaurant.cuisines.some((cuisine) => cuisine.toLowerCase().includes(normalizedQuery))

		return nameMatches || cuisinesMatch
	})
}

export function findRestaurantBySlug(restaurants: Restaurant[], slug: string): Restaurant | null {
	return restaurants.find((restaurant) => restaurant.slug === slug) ?? null
}

export function formatServiceWindow(start?: string, end?: string): string {
	if (start && end) return `${start} - ${end}`
	if (start) return `From ${start}`
	if (end) return `Until ${end}`
	return 'All day'
}
