import { ZapIcon } from 'lucide-react'
import { formatServiceWindow } from '@/lib/eat-club'
import type { Deal } from '@/types'
import { Button } from '../ui/button'

type DealCardProps = {
	deal: Deal
}

export function DealCard({ deal }: DealCardProps) {
	return (
		<article className='py-3 border-b last:border-b-0'>
			<div className='flex justify-between items-center gap-3'>
				<div>
					<p className='text-xl font-bold text-secondary-foreground flex gap-1 items-center'>
						<ZapIcon className='text-yellow-300' />
						{deal.discount}% Off
					</p>
					<p className='text-xs font-medium text-zinc-500'>Between {formatServiceWindow(deal.start, deal.end)}</p>
					{typeof deal.qtyLeft === 'number' ? (
						<p className='mt-1 text-xxs text-zinc-400'>{deal.qtyLeft} deals left</p>
					) : null}
				</div>

				<Button variant='secondary' size='lg'>
					Redeem
				</Button>
			</div>
		</article>
	)
}
