'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { BookTextIcon, Clock3, HeartIcon, MapPinIcon, MapPinnedIcon, PhoneCallIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { DealCard } from '@/components/restaurants/deal-card'
import { findRestaurantBySlug, sortDealsByHighestDiscount } from '@/lib/eat-club'
import { useRestaurantsQuery } from '@/hooks/use-restaurants'
import type { Restaurant } from '@/types'
import { FALLBACK_IMAGE } from '@/lib/constants'

function RestaurantHeroImage({ src, alt }: { src: string; alt: string }) {
	const [imageSrc, setImageSrc] = useState(src)

	return (
		<div className='mx-auto w-full max-w-6xl relative aspect-video md:mt-8'>
			<Image
				src={imageSrc}
				alt={alt}
				fill
				loading='eager'
				className='object-cover'
				sizes='(max-width: 640px) 100vw, 768px'
				onError={() => setImageSrc(FALLBACK_IMAGE)}
			/>
			<Badge variant='secondary' className='absolute right-4 top-1 md:top-4'>
				🌟 New
			</Badge>
		</div>
	)
}

function ActionItems() {
	// TODO: Replace with real links and action items
	const ACTION_ITEMS: { Icon: typeof BookTextIcon; label: string }[] = [
		{ Icon: BookTextIcon, label: 'Menu' },
		{ Icon: PhoneCallIcon, label: 'Call us' },
		{ Icon: MapPinnedIcon, label: 'Location' },
		{ Icon: HeartIcon, label: 'Favourite' },
	]

	return (
		<div className='mx-auto w-full max-w-6xl grid grid-cols-4 border-b py-3'>
			{ACTION_ITEMS.map(({ Icon, label }) => (
				<div key={label} className='flex flex-col items-center gap-1'>
					<Icon />
					<p className='text-xs font-semibold capitalize'>{label}</p>
				</div>
			))}
		</div>
	)
}

function RestaurantInfo({ restaurant }: { restaurant: Restaurant }) {
	return (
		<>
			<div className='mx-auto w-full max-w-4xl px-4'>
				<div className='mx-4 border-b py-4'>
					<h1 className='mb-1 text-center text-2xl font-black'>{restaurant.name}</h1>

					<p className='text-center text-sm font-medium text-zinc-500'>
						{restaurant.cuisines.join(' • ') || 'Various cuisines'} • $
					</p>
				</div>

				<div className='flex flex-col gap-3 border-b py-3 text-zinc-600'>
					{restaurant.open || restaurant.close ? (
						<p className='flex items-center gap-2 text-sm font-medium'>
							<Clock3 className='text-zinc-500' size={24} />
							Hours: {restaurant.open ?? '?'} - {restaurant.close ?? '?'}
						</p>
					) : null}

					<p className='flex items-center gap-2 text-sm font-medium text-zinc-600'>
						<MapPinIcon className='text-zinc-500' size={24} />
						{[restaurant.address, restaurant.suburb].filter(Boolean).join(', ') || 'Location unavailable'} • 1.0km Away
					</p>
				</div>
			</div>
		</>
	)
}

function RestaurantDeals({ restaurant }: { restaurant: Restaurant }) {
	const deals = useMemo(() => sortDealsByHighestDiscount(restaurant.deals ?? []), [restaurant.deals])

	return (
		<section id='section-restaurant-deals' className='mx-auto w-full max-w-4xl px-4'>
			{deals.length ? (
				<div>
					{deals.map((deal) => (
						<DealCard key={deal.id} deal={deal} />
					))}
				</div>
			) : (
				<p className='p-4 text-sm text-zinc-600'>No deals available for this restaurant.</p>
			)}
		</section>
	)
}

export default function RestaurantPage() {
	const params = useParams<{ slug: string }>()
	const { data, isPending, isError, error, refetch } = useRestaurantsQuery()

	const restaurant = useMemo(() => findRestaurantBySlug(data ?? [], params.slug), [data, params.slug])

	if (isPending) {
		return <div className='h-96 animate-pulse rounded-sm bg-zinc-200' />
	}

	if (isError) {
		return (
			<div className='rounded-sm bg-red-50 p-4 text-sm text-red-700'>
				<p>Unable to load restaurant details.</p>
				<p className='mt-1'>{error instanceof Error ? error.message : 'Unknown error'}</p>
				<button
					type='button'
					onClick={() => refetch()}
					className='mt-3 rounded-full bg-destructive px-3 py-1.5 font-medium text-white'
				>
					Retry
				</button>
			</div>
		)
	}

	if (!restaurant) {
		return <p className='rounded-sm bg-white p-4 text-sm text-zinc-600'>Restaurant not found.</p>
	}

	return (
		<div className='mb-8'>
			<RestaurantHeroImage key={restaurant.slug} src={restaurant.imageUrl} alt={restaurant.name} />

			<ActionItems />

			<RestaurantInfo restaurant={restaurant} />

			<RestaurantDeals restaurant={restaurant} />
		</div>
	)
}
