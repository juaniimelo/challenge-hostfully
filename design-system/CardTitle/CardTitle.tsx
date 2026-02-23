interface CardTitleProps {
    title: string;
}

export const CardTitle = ({ title }: CardTitleProps) => {
    return <h2 className="text-lg font-bold text-gray-dark">{title}</h2>
}