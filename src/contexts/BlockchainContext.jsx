import { createContext, useContext, useState } from 'react';
import { blockchainService } from '../services/blockchain';
import { useWallet } from './WalletContext';
import { openContractCall } from '@stacks/connect';
import { uintCV, PostConditionMode } from '@stacks/transactions';

const BlockchainContext = createContext();

export const BlockchainProvider = ({ children }) => {
    const { userData, userSession } = useWallet();
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [txStatus, setTxStatus] = useState({ status: 'idle', hash: null, error: null });

    // Refresh courses data
    const refreshCourses = async () => {
        setIsLoading(true);
        try {
            const data = await blockchainService.getCourses();
            setCourses(data);
        } catch (error) {
            console.error('Failed to fetch courses:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // Enroll in a course
    const enrollInCourse = async (courseId, price) => {
        setTxStatus({ status: 'pending', hash: null, error: null });

        const functionArgs = [uintCV(courseId)];

        // Config for contract call
        const options = {
            contractAddress: 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM', // Replace
            contractName: 'course-manager',
            functionName: 'enroll-in-course',
            functionArgs,
            network: blockchainService.network,
            appDetails: {
                name: 'ChainTutor',
                icon: window.location.origin + '/vite.svg',
            },
            postConditionMode: PostConditionMode.Allow, // For simple testing, restricting in prod
            onFinish: (data) => {
                setTxStatus({
                    status: 'confirming',
                    hash: data.txId,
                    error: null
                });
            },
            onCancel: () => {
                setTxStatus({ status: 'idle', hash: null, error: 'Transaction cancelled' });
            },
        };

        try {
            await openContractCall(options);
        } catch (error) {
            setTxStatus({ status: 'error', hash: null, error: error.message });
        }
    };

    // Reset transaction status
    const resetTxStatus = () => {
        setTxStatus({ status: 'idle', hash: null, error: null });
    };

    return (
        <BlockchainContext.Provider
            value={{
                courses,
                isLoading,
                refreshCourses,
                enrollInCourse,
                txStatus,
                resetTxStatus
            }}
        >
            {children}
        </BlockchainContext.Provider>
    );
};

export const useBlockchain = () => {
    const context = useContext(BlockchainContext);
    if (!context) {
        throw new Error('useBlockchain must be used within a BlockchainProvider');
    }
    return context;
};
