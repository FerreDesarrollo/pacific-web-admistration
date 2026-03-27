import { Button as ButtonPrime } from 'primereact/button';

interface ButtonProps {
    label?: string;
    icon?: string;
    loading?: boolean;
    onClick?: () => void;
    severity?: "secondary" | "success" | "info" | "warning" | "danger" | "help" | "contrast" | undefined
    size?: 'sm' | 'md' | 'lg';
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
}


const sizeClasses: Record<string, string> = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
};

export default function Button({
    label,
    icon,
    loading,
    onClick,
    severity,
    size = 'md',
    type = 'button',
    className = '',
    disabled = false,
}: ButtonProps) {
    return (
        <ButtonPrime
            label={label}
            iconPos='right'
            icon={icon}
            severity={severity}
            loading={loading}
            onClick={onClick}
            disabled={disabled}
            type={type}
            className={`
                ${sizeClasses[size]}
                rounded transition-colors duration-200
                ${className}
            `}
            onError={() => console.error('Error al hacer clic en el botón')}
        />
    );
}