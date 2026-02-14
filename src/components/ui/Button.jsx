import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

const Button = ({
    children,
    variant = 'primary',
    className,
    isLoading = false,
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary-hover active:scale-95 shadow-md hover:shadow-lg focus:ring-primary",
        secondary: "bg-secondary text-white hover:bg-secondary-light active:scale-95 shadow-md focus:ring-secondary",
        outline: "border-2 border-secondary/20 text-secondary hover:bg-secondary/5 hover:border-secondary/40 active:scale-95 focus:ring-secondary/20",
        ghost: "text-secondary hover:bg-slate-100 active:scale-95 focus:ring-slate-200",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            disabled={isLoading || disabled}
            {...props}
        >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {children}
        </button>
    );
};

export default Button;
