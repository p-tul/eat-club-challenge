'use client'

import { useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { SearchBar } from '@/components/restaurants/search-bar'
import { RestaurantCard } from '@/components/restaurants/restaurant-card'
import { filterRestaurants } from '@/lib/eat-club'
import { useRestaurantsQuery } from '@/hooks/use-restaurants'
import { Button } from '../ui/button'

export function RestaurantsListScreen() {
	const router = useRouter()
	const pathname = usePathname()
	const searchParams = useSearchParams()
	const { data, isPending, isError, error, refetch, isRefetching } = useRestaurantsQuery()

	const query = searchParams.get('q') ?? ''

	const filteredRestaurants = useMemo(() => filterRestaurants(data ?? [], query), [data, query])

	// TODO: Extract search logic to a custom hook, apply fuzzy search across define params
	function onSearchChange(nextValue: string) {
		const params = new URLSearchParams(searchParams.toString())

		if (nextValue.trim()) {
			params.set('q', nextValue)
		} else {
			params.delete('q')
		}

		const nextQueryString = params.toString()
		router.replace(nextQueryString ? `${pathname}?${nextQueryString}` : pathname, {
			scroll: false,
		})
	}

	function clearSearch() {
		onSearchChange('')
	}

	return (
		<div>
			{/* TODO: Extract into high-level component so that it shows during loading state */}
			<SearchBar value={query} onChange={onSearchChange} clear={clearSearch} />

			<div className='mx-auto _min-h-screen w-full max-w-xl px-4 py-4 mb-10 md:max-w-6xl md:px-6 md:py-8'>
				<div className='space-y-4'>
					<h1 className='sr-only'>Restaurants</h1>

					{isPending ? (
						<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
							{Array.from({ length: 6 }).map((_, index) => (
								<div key={index} className='h-64 animate-pulse rounded-2xl bg-zinc-200' />
							))}
						</div>
					) : null}

					{isError ? (
						<div className='rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-destructive'>
							<p>Unable to load restaurants.</p>
							<p className='mt-1'>{error instanceof Error ? error.message : 'Unknown error'}</p>
							<Button variant='destructive' type='button' onClick={() => refetch()} className='mt-3'>
								Retry
							</Button>
						</div>
					) : null}

					{!isPending && !isError ? (
						<>
							{isRefetching ? <p className='text-xs text-zinc-500'>Refreshing...</p> : null}

							<section className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
								{filteredRestaurants.map((restaurant) => (
									<RestaurantCard key={restaurant.id} restaurant={restaurant} />
								))}
							</section>

							{!filteredRestaurants.length ? (
								<p className='rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600'>
									No restaurants match your search.
								</p>
							) : null}
						</>
					) : null}
				</div>
			</div>
		</div>
	)
}
