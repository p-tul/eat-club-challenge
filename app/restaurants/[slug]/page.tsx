'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { useParams } from 'next/navigation'
import { BookTextIcon, Clock3, HeartIcon, MapPinIcon, MapPinnedIcon, PhoneCallIcon } from 'lucide-react'
import { DealCard } from '@/components/restaurants/deal-card'
import { findRestaurantBySlug, sortDealsByHighestDiscount } from '@/lib/eat-club'
import { useRestaurantsQuery } from '@/hooks/use-restaurants'

function RestaurantHeroImage({ src, alt }: { src: string; alt: string }) {
	const [imageSrc, setImageSrc] = useState(src)

	return (
		<Image
			src={imageSrc}
			alt={alt}
			fill
			unoptimized
			loading='eager'
			className='object-cover'
			sizes='(max-width: 640px) 100vw, 768px'
			onError={() => {
				setImageSrc('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80')
			}}
		/>
	)
}

export default function RestaurantPage() {
	const params = useParams<{ slug: string }>()
	const { data, isPending, isError, error, refetch } = useRestaurantsQuery()

	const restaurant = useMemo(() => findRestaurantBySlug(data ?? [], params.slug), [data, params.slug])

	const deals = useMemo(() => sortDealsByHighestDiscount(restaurant?.deals ?? []), [restaurant?.deals])

	const NavIcons: { Icon: typeof BookTextIcon; label: string }[] = [
		{ Icon: BookTextIcon, label: 'Menu' },
		{ Icon: PhoneCallIcon, label: 'Call us' },
		{ Icon: MapPinnedIcon, label: 'Location' },
		{ Icon: HeartIcon, label: 'Favourite' },
	]

	return (
		<>
			{isPending ? <div className='h-96 animate-pulse rounded-sm bg-zinc-200' /> : null}

			{isError ? (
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
			) : null}

			{!isPending && !isError && !restaurant ? (
				<p className='rounded-sm bg-white p-4 text-sm text-zinc-600'>Restaurant not found.</p>
			) : null}

			{restaurant ? (
				<>
					<section className=''>
						<div className='aspect-video relative'>
							<RestaurantHeroImage key={restaurant.slug} src={restaurant.imageUrl} alt={restaurant.name} />
						</div>

						<div className='grid grid-cols-4 py-3 border-b'>
							{NavIcons.map(({ Icon, label }, i) => (
								<div key={i} className='flex flex-col gap-1 items-center'>
									<Icon />
									<p className='text-xs capitalize font-semibold'>{label}</p>
								</div>
							))}
						</div>

						<div className='mx-auto w-full max-w-xl px-4'>
							<div className='border-b py-4 mx-4'>
								<h1 className='text-2xl mb-1 font-black text-center'>{restaurant.name}</h1>

								<p className='text-sm text-zinc-500 text-center font-medium'>
									{restaurant.cuisines.join(' • ') || 'Various cuisines'} • $
								</p>
							</div>

							<div className='border-b py-3 flex flex-col gap-3 text-zinc-600'>
								{restaurant.open || restaurant.close ? (
									<p className='flex items-center gap-2 text-sm font-medium'>
										<Clock3 className='text-zinc-500' size={24} />
										Hours: {restaurant.open ?? '?'} - {restaurant.close ?? '?'}
									</p>
								) : null}

								<p className='flex items-center gap-2 text-sm text-zinc-600 font-medium'>
									<MapPinIcon className='text-zinc-500' size={24} />
									{[restaurant.address, restaurant.suburb].filter(Boolean).join(', ') || 'Location unavailable'} • 1.0km
									Away
								</p>
							</div>
						</div>
					</section>

					<section id='section-restaurant-deals' className='mx-auto w-full max-w-xl px-4'>
						{deals.length ? (
							<div className=''>
								{deals.map((deal) => (
									<DealCard key={deal.id} deal={deal} />
								))}
							</div>
						) : (
							<p className='p-4 text-sm text-zinc-600'>No deals available for this restaurant.</p>
						)}
					</section>
				</>
			) : null}
		</>
	)
}
