import { Wallet, LogOut, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { useWallet } from '../contexts/WalletContext';
import Button from './ui/Button';

const WalletButton = () => {
    const { address, isConnecting, userData, connectWallet, disconnectWallet } = useWallet();
    const [copied, setCopied] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);

    // If not connected, show connect button
    if (!userData) {
        return (
            <Button
                variant="primary"
                onClick={connectWallet}
                isLoading={isConnecting}
                className="flex items-center space-x-2"
            >
                <Wallet className="h-4 w-4" />
                <span>Connect Wallet</span>
            </Button>
        );
    }

    // Format address for display (e.g., SP12...3456)
    const formatAddress = (addr) => {
        if (!addr) return '';
        return `${addr.slice(0, 4)}...${addr.slice(-4)}`;
    };

    const copyAddress = () => {
        if (address) {
            navigator.clipboard.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="relative">
            <Button
                variant="outline"
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 border-primary/20 text-primary hover:bg-primary/5"
            >
                <Wallet className="h-4 w-4" />
                <span>{formatAddress(address)}</span>
            </Button>

            {/* Dropdown Menu */}
            {showDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-surface rounded-lg shadow-lg border border-slate-100 py-1 z-50 animate-fade-in">
                    <div className="px-4 py-3 border-b border-slate-100">
                        <p className="text-sm font-medium text-secondary">Connected Wallet</p>
                        <div className="flex items-center mt-1 space-x-2">
                            <span className="text-xs text-secondary-lighter break-all truncate">
                                {address}
                            </span>
                            <button
                                onClick={copyAddress}
                                className="text-secondary-lighter hover:text-primary transition-colors p-1"
                                title="Copy Address"
                            >
                                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            </button>
                        </div>
                    </div>

                    <div className="py-1">
                        <button
                            onClick={() => {
                                disconnectWallet();
                                setShowDropdown(false);
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2 transition-colors"
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Disconnect</span>
                        </button>
                    </div>
                </div>
            )}

            {/* Click outside handler (simple backdrop) */}
            {showDropdown && (
                <div
                    className="fixed inset-0 z-40 bg-transparent cursor-default"
                    onClick={() => setShowDropdown(false)}
                />
            )}
        </div>
    );
};

export default WalletButton;
