import { BadgeCheck } from "lucide-react";

export const MainFooter = () => {
    return (
        <footer className="px-4 sm:px-6 md:px-10 lg:px-20 py-4 md:py-5 border-t border-gray-light flex items-center justify-between">
            <div className="flex items-center gap-2">
                <BadgeCheck color="#92969e" size={20} strokeWidth={2} />
                <span className="text-sm text-[#92969e]">Booking Manager v1.0.0</span>
            </div>
        </footer>
    )
}