export function RestaurantsListFallback() {
	return (
		<main className='mx-auto min-h-screen w-full max-w-xl px-4 py-5 md:max-w-3xl md:px-6 md:py-8'>
			<div className='space-y-3'>
				{Array.from({ length: 3 }).map((_, index) => (
					<div key={index} className='h-64 animate-pulse rounded-2xl bg-zinc-200' />
				))}
			</div>
		</main>
	)
}
