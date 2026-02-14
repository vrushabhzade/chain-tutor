import { cn } from '../../utils/cn';

const Card = ({ children, className, hover = true, ...props }) => {
    return (
        <div
            className={cn(
                "bg-surface rounded-xl border border-slate-200 shadow-sm p-6 transition-all duration-300",
                hover && "hover:shadow-md hover:-translate-y-1",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
