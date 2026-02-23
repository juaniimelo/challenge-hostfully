'use client'
import Link from 'next/link'
import { CalendarDays, Bell } from 'lucide-react';

export const MainHeader = () => {
    return (
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 md:px-10 lg:px-20 py-4 md:py-5">
            <div className="flex items-center justify-between gap-2">
                <Link href="/" className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tighter flex items-center gap-2 min-w-0">
                  <div className='h-10 w-10 flex items-center justify-center bg-primary rounded-full'>
                    <CalendarDays color="#ffffff" size={22} />
                  </div>
                  Booking Manager
                </Link>
                <div className='h-10 w-10 flex items-center justify-center bg-gray-light rounded-full cursor-pointer'>
                    <Bell color="#25282b" size={22} />
                </div>
            </div>
        </header>
    )
}