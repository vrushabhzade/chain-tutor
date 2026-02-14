import { CheckCircle, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { cn } from '../utils/cn';
import Button from './ui/Button';

const TransactionStatus = ({ status, hash, error, onRetry, className }) => {
    if (status === 'idle') return null;

    return (
        <div className={cn("p-4 rounded-lg border", className, {
            "bg-blue-50 border-blue-200 text-blue-700": status === 'pending' || status === 'confirming',
            "bg-green-50 border-green-200 text-green-700": status === 'success',
            "bg-red-50 border-red-200 text-red-700": status === 'error',
        })}>
            <div className="flex items-start gap-3">
                {status === 'pending' || status === 'confirming' ? (
                    <Loader2 className="h-5 w-5 animate-spin mt-0.5" />
                ) : status === 'success' ? (
                    <CheckCircle className="h-5 w-5 mt-0.5" />
                ) : (
                    <AlertCircle className="h-5 w-5 mt-0.5" />
                )}

                <div className="flex-1">
                    <h4 className="font-semibold text-sm">
                        {status === 'pending' && 'Transaction Pending'}
                        {status === 'confirming' && 'Confirming Transaction...'}
                        {status === 'success' && 'Transaction Successful!'}
                        {status === 'error' && 'Transaction Failed'}
                    </h4>

                    <p className="text-xs mt-1 opacity-90">
                        {status === 'pending' && 'Waiting for you to sign in wallet...'}
                        {status === 'confirming' && 'Broadcasted to network. Waiting for confirmation.'}
                        {status === 'success' && 'Your transaction has been confirmed on the blockchain.'}
                        {status === 'error' && (error || 'Something went wrong. Please try again.')}
                    </p>

                    {hash && (
                        <a
                            href={`https://explorer.hiro.so/txid/${hash}?chain=testnet`} // Default to testnet
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center text-xs font-medium hover:underline"
                        >
                            View on Explorer <ArrowRight className="h-3 w-3 ml-1" />
                        </a>
                    )}

                    {status === 'error' && onRetry && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onRetry}
                            className="mt-2 h-8 text-xs border-red-200 text-red-700 hover:bg-red-100"
                        >
                            Try Again
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TransactionStatus;
