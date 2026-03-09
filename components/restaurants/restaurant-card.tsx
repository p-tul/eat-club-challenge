'use client'

import Image from 'next/image'
import { HeartIcon } from 'lucide-react'
import { useState } from 'react'
import { Restaurant } from '@/types'
import Link from 'next/link'

type RestaurantCardProps = {
	restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
	const [imageSrc, setImageSrc] = useState(restaurant.imageUrl)

	return (
		<Link href={`/restaurants/${restaurant.slug}`} className='w-full overflow-hidden text-left transition'>
			<div className='relative h-44 w-full overflow-hidden rounded'>
				<Image
					src={imageSrc}
					alt={restaurant.name}
					fill
					unoptimized
					className='object-cover'
					style={{ viewTransitionName: `restaurant-image-${restaurant.slug}` }}
					sizes='(max-width: 640px) 100vw, 480px'
					onError={() => {
						setImageSrc('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80')
					}}
				/>
				{restaurant.bestDiscount > 0 ? (
					<div className='absolute left-2 top-2 rounded-xs bg-orange-700 px-2 py-1 text-white shadow'>
						<div className=' text font-bold'>{restaurant.bestDiscount}% off</div>
						<div className='text-xxs'>Anytime today</div> {/* TODO: Implement opening hours logic */}
					</div>
				) : null}
			</div>

			<div className='space-y-1 p-3'>
				<div className='flex gap-4 justify-between items-center'>
					<h2
						className='text-lg font-black leading-tight'
						style={{ viewTransitionName: `restaurant-title-${restaurant.slug}` }}
					>
						{restaurant.name}
					</h2>

					<HeartIcon size={24} className='text-zinc-400' />
				</div>
				<p className='text-zinc-500'>0.5km Away, {restaurant.suburb}</p>{' '}
				{/* TODO: Implement Geoloaction logic to display distance to restaurant from User */}
				<p className='text-xxs font-semibold text-zinc-600'>{restaurant.cuisines.join(', ') || 'Various cuisines'}</p>
				<p className='text-zinc-500'>Dine In • Takeaway • Order Online</p> {/* TODO: Replace with real data */}
			</div>
		</Link>
	)
}
