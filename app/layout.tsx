import type { Metadata } from 'next'
import './globals.css'
import { AppQueryProvider } from '@/components/providers/query-provider'
import { Header } from '@/components/global/header'

export const metadata: Metadata = {
	title: 'Eat Club Challenge',
	description: 'Restaurant listing and details app for Eat Club',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en' className='font-sans'>
			<body className='antialiased'>
				<AppQueryProvider>
					<Header />
					{children}
				</AppQueryProvider>
			</body>
		</html>
	)
}
