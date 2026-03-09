import { SlidersHorizontalIcon, UserIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export function Header() {
	return (
		<header className='border-b mx-auto w-full max-w-xl px-5 flex pt-8 pb-3 items-end fixed top-0 z-10 bg-white'>
			<div className='w-12 text-zinc-600'>
				<UserIcon size={28} />
			</div>
			<Link href='/restaurants' className='flex-1'>
				<Image src='/logo.png' alt='Eat Club Logo' width={32} height={32} className='mx-auto' />
			</Link>
			<div className='w-12 text-zinc-600'>
				<SlidersHorizontalIcon size={28} className='ml-auto' />
			</div>
		</header>
	)
}
