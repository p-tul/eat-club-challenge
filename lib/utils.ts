import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { BLOCKED_IMAGE_HOSTS, FALLBACK_IMAGE } from './constants'

function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

function toBool(value: string | boolean | undefined): boolean {
	if (typeof value === 'boolean') return value
	return value === 'true'
}

function toNumber(value: string | number | undefined): number {
	if (typeof value === 'number') return value
	if (!value) return 0
	const parsed = Number(value)
	return Number.isFinite(parsed) ? parsed : 0
}

function slugify(value: string): string {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
}

function sanitizeImageUrl(imageUrl?: string): string {
	if (!imageUrl) return FALLBACK_IMAGE

	try {
		const parsed = new URL(imageUrl)
		if (BLOCKED_IMAGE_HOSTS.has(parsed.hostname)) {
			return FALLBACK_IMAGE
		}
		return parsed.toString()
	} catch {
		return FALLBACK_IMAGE
	}
}

export { cn, toBool, toNumber, slugify, sanitizeImageUrl }
