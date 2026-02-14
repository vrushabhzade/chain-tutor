
// Mock AI Service simulating Claude API
// In production, this would call a backend endpoint wrapping the Anthropic API

export const aiService = {
    /**
     * Analyze user profile and history to suggest courses
     * @param {Object} userProfile - User data
     * @param {Array} courseHistory - List of completed/enrolled courses
     * @returns {Promise<Array>} - List of recommended course IDs with reasons
     */
    async getCourseRecommendations(userProfile, courseHistory) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Simple reasoning logic for mock
        const hasCompletedBasics = courseHistory.some(c => c.id === 1 && c.status === 'completed');
        const hasIntermediate = courseHistory.some(c => c.id === 2);

        if (!hasCompletedBasics) {
            return [
                {
                    courseId: 1,
                    matchScore: 98,
                    reason: "Based on your new profile, starting with the fundamentals is the best way to build a solid foundation in Bitcoin development."
                },
                {
                    courseId: 2,
                    matchScore: 45,
                    reason: "You might find this challenging without the basics, but it's a great next step."
                }
            ];
        }

        if (hasCompletedBasics && !hasIntermediate) {
            return [
                {
                    courseId: 2,
                    matchScore: 95,
                    reason: "You've mastered the basics! Clarity smart contracts are the logical next step to start building applications."
                },
                {
                    courseId: 3,
                    matchScore: 80,
                    reason: "DeFi is a hot topic, and your background suggests you'd grasp the financial concepts quickly."
                }
            ];
        }

        return [
            {
                courseId: 3,
                matchScore: 92,
                reason: "You're ready for advanced topics. Building DeFi on Bitcoin puts you at the cutting edge of the industry."
            }
        ];
    },

    /**
     * Generate a personalized learning path
     * @param {string} goal - User's stated goal (e.g. "Become a Smart Contract dev")
     */
    async generateLearningPath(goal) {
        await new Promise(resolve => setTimeout(resolve, 2000));

        return {
            goal,
            steps: [
                { title: "Master Bitcoin Fundamentals", status: "completed", estimatedTime: "2 weeks" },
                { title: "Learn Clarity Syntax", status: "current", estimatedTime: "1 week" },
                { title: "Build First Smart Contract", status: "pending", estimatedTime: "3 days" },
                { title: "Deploy to Testnet", status: "pending", estimatedTime: "1 day" },
                { title: "Capstone Project: DeFi Swap", status: "pending", estimatedTime: "2 weeks" }
            ]
        };
    }
};
