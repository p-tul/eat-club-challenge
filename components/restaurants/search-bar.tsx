'use client'

import { CircleXIcon, Search } from 'lucide-react'

type SearchBarProps = {
	value: string
	onChange: (value: string) => void
	clear: () => void
}

export function SearchBar({ value, onChange, clear }: SearchBarProps) {
	return (
		<label className='block font-semibold sticky top-0 bg-white z-10'>
			<Search
				size={14}
				aria-hidden
				strokeWidth={3}
				className='pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-semibold'
			/>
			<input
				value={value}
				onChange={(event) => onChange(event.target.value)}
				placeholder='e.g. chinese, pizza'
				className='h-10 w-full border-b px-10 text-sm text-zinc-500 outline-none transition placeholder:text-zinc-300'
			/>
			{value ? (
				<CircleXIcon
					size={16}
					className='cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500'
					onClick={clear}
				/>
			) : null}
		</label>
	)
}
