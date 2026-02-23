import { InfoIcon } from "lucide-react";

interface AlertProps {
    variant: "success" | "error" | "warning" | "info";
    title: string;
    description: string;
}

const variantStyles = {
    info: {
        wrapper: "border-[#d5e3fb] bg-[#eef3fd]",
        icon: "#0062ff",
        title: "text-[#19202f]",
        description: "text-primary",
    },
    error: {
        wrapper: "border-red-200 bg-red-50",
        icon: undefined as string | undefined,
        title: "text-red-900",
        description: "text-red-700",
    },
    success: {
        wrapper: "border-green-200 bg-green-50",
        icon: "#16a34a",
        title: "text-green-900",
        description: "text-green-700",
    },
    warning: {
        wrapper: "border-amber-200 bg-amber-50",
        icon: "#d97706",
        title: "text-amber-900",
        description: "text-amber-700",
    },
} as const;

export const BookingAlert = ({ variant, title, description }: AlertProps) => {
    const style = variantStyles[variant];
    const showIcon = variant !== "error";

    return (
        <div className={`border rounded-lg p-4 flex items-start gap-2 ${style.wrapper} hidden lg:flex`}>
            {showIcon && style.icon && (
                <InfoIcon
                    color={style.icon}
                    size={20}
                    strokeWidth={2}
                    className="shrink-0"
                />
            )}
            <div className="flex flex-col">
                <h3 className={`text-sm font-bold ${style.title}`}>{title}</h3>
                <p className={`text-sm whitespace-pre-line ${style.description}`}>{description}</p>
            </div>
        </div>
    );
};