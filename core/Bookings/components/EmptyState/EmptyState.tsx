import { CalendarX } from "lucide-react";

export const EmptyState = () => {
    return (
        <div className="h-[400px] w-full flex flex-col items-center justify-center gap-5 bg-[#f4f6fccf] rounded-lg p-5 border-2 border-dashed border-[#eaeef6]">
            <div className="flex items-center justify-center h-20 w-20 bg-[#e9effbb2] rounded-full">
                <CalendarX color="#9ca3af" size={40} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col items-center justify-center gap-2">
                <h4 className="text-xl sm:text-2xl font-bold text-gray-dark tracking-tighter text-center">No bookings yet</h4>
                <p className="text-sm text-[#6b7280] text-center max-w-[300px] px-2">Start by adding your first guest stay using the form above.</p>
            </div>
        </div>
    )
}