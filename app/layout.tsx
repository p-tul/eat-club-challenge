import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { AppQueryProvider } from '@/providers/query-provider'
import { Header } from '@/components/global/header'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Footer } from '@/components/global/footer'

const generalGrotesque = localFont({
	src: '../public/fonts/generalGrotesque.otf',
	variable: '--font-sans',
	display: 'swap',
})

export const metadata: Metadata = {
	title: 'Eat Club',
	description: 'Restaurant listing and details app for Eat Club',
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en' className={`${generalGrotesque.variable} font-sans`}>
			<body className='antialiased'>
				<AppQueryProvider>
					<Header />

					<main className='fixed top-[77.5px] bottom-0 w-full'>
						<ScrollArea className='h-full'>
							{children}
							<Footer />
						</ScrollArea>
					</main>
				</AppQueryProvider>
			</body>
		</html>
	)
}
