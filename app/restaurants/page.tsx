import { Suspense } from 'react'
import { RestaurantsListScreen } from '@/components/restaurants/restaurants-list-screen'
import { RestaurantsListFallback } from '@/components/restaurants/restaurant-list-fallback'

export default function RestaurantsPage() {
	return (
		<Suspense fallback={<RestaurantsListFallback />}>
			<RestaurantsListScreen />
		</Suspense>
	)
}
