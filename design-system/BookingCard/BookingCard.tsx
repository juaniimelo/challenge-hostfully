export const BookingCard = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex flex-col gap-5 bg-white rounded-lg p-4 sm:p-5 border border-gray-light shadow-xs">
            {children}
        </div>
    )
}