// Simplified blockchain service for MVP deployment
// Real Stacks SDK integration can be added after deployment

const CONTRACT_ADDRESS = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM';
const CONTRACT_NAME = 'course-manager';

export const blockchainService = {
    network: { name: 'testnet' },

    /**
     * Fetch all courses from the smart contract
     * Currently returns mock data for MVP
     */
    async getCourses() {
        try {
            // Mock data for MVP - replace with actual contract calls after deployment
            return [];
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
            // Mock implementation
            return null;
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

