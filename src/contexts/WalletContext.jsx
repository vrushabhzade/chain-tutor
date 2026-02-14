import { createContext, useContext, useState, useEffect } from 'react';
import { AppConfig, UserSession, showConnect } from '@stacks/connect';

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
    const [address, setAddress] = useState(null);
    const [userData, setUserData] = useState(null);
    const [isConnecting, setIsConnecting] = useState(false);
    const [error, setError] = useState(null);

    const appConfig = new AppConfig(['store_write', 'publish_data']);
    const userSession = new UserSession({ appConfig });

    useEffect(() => {
        if (userSession.isUserSignedIn()) {
            const data = userSession.loadUserData();
            setUserData(data);
            // Stacks address specifically (mainnet/testnet depending on network)
            // For now, we'll extract the testnet address as default
            setAddress(data.profile.stxAddress.testnet);
        }
    }, []);

    const connectWallet = () => {
        setIsConnecting(true);
        showConnect({
            appDetails: {
                name: 'ChainTutor',
                icon: window.location.origin + '/vite.svg', // Update with actual icon
            },
            redirectTo: '/',
            onFinish: () => {
                const data = userSession.loadUserData();
                setUserData(data);
                setAddress(data.profile.stxAddress.testnet);
                setIsConnecting(false);
            },
            onCancel: () => {
                setIsConnecting(false);
            },
            userSession,
        });
    };

    const disconnectWallet = () => {
        userSession.signUserOut();
        setUserData(null);
        setAddress(null);
    };

    return (
        <WalletContext.Provider
            value={{
                address,
                userData,
                isConnecting,
                error,
                connectWallet,
                disconnectWallet,
                userSession
            }}
        >
            {children}
        </WalletContext.Provider>
    );
};

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) {
        throw new Error('useWallet must be used within a WalletProvider');
    }
    return context;
};
