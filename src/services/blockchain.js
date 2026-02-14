import { StacksMocknet, StacksTestnet, StacksMainnet } from '@stacks/network';
import { callReadOnlyFunction, cvToValue, standardPrincipalCV, uintCV } from '@stacks/transactions';

const network = new StacksTestnet(); // Default to testnet
const CONTRACT_ADDRESS = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM'; // Replace with actual deployment address
const CONTRACT_NAME = 'course-manager';

export const blockchainService = {
    network,

    /**
     * Fetch all courses from the smart contract
     * Note: logic depends on how data is structured in the contract.
     * For now, we'll mock this or assume a specific structure.
     */
    async getCourses() {
        try {
            // In a real app, we might call a read-only function that returns a list
            // or iterate through IDs if the contract doesn't support returning lists.
            // For this MVP, we'll assume we fetch by ID 1-10 or similar.

            // Placeholder for actual contract call
            /*
            const result = await callReadOnlyFunction({
              network,
              contractAddress: CONTRACT_ADDRESS,
              contractName: CONTRACT_NAME,
              functionName: 'get-all-courses',
              functionArgs: [],
              senderAddress: CONTRACT_ADDRESS,
            });
            return cvToValue(result);
            */

            return []; // Return empty array for now until contract is deployed
        } catch (error) {
            console.error('Error fetching courses:', error);
            return [];
        }
    },

    /**
     * Check if a student is enrolled in a course
     */
    async getEnrollmentStatus(courseId, studentAddress) {
        try {
            const result = await callReadOnlyFunction({
                network,
                contractAddress: CONTRACT_ADDRESS,
                contractName: CONTRACT_NAME,
                functionName: 'get-enrollment',
                functionArgs: [uintCV(courseId), standardPrincipalCV(studentAddress)],
                senderAddress: studentAddress,
            });
            return cvToValue(result);
        } catch (error) {
            console.error('Error fetching enrollment:', error);
            return null;
        }
    },

    /**
     * Get formatted explorer URL for a transaction
     */
    getExplorerUrl(txId) {
        return `https://explorer.hiro.so/txid/${txId}?chain=testnet`;
    }
};
