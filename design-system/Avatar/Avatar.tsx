import { User } from 'lucide-react';

export const Avatar = () => {
    return (
        <div className='h-12 w-12 flex items-center justify-center bg-gray-light rounded-full'>
            <User size={24} strokeWidth={2} className='text-primary'/>
        </div>
    )
}