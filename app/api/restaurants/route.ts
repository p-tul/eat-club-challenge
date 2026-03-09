import { NextResponse } from 'next/server'
import { fetchRestaurantsFromSource } from '@/lib/eat-club'

export async function GET() {
	try {
		// TODO: Add edge cache/revalidation headers and structured errors for production
		const restaurants = await fetchRestaurantsFromSource()
		return NextResponse.json(restaurants)
	} catch {
		return NextResponse.json({ message: 'Failed to fetch restaurants' }, { status: 502 })
	}
}
