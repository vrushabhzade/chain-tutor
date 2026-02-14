import { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Loader2 } from 'lucide-react';
import { aiService } from '../services/ai';
import { useBlockchain } from '../contexts/BlockchainContext';
import { Link } from 'react-router-dom';
import Card from './ui/Card';
import Button from './ui/Button';

const AICourseRecommender = ({ userHistory = [] }) => {
    const { courses } = useBlockchain();
    const [recommendations, setRecommendations] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRecommendations = async () => {
            setIsLoading(true);
            try {
                const userProfile = { level: 'beginner' }; // Mock profile
                const recs = await aiService.getCourseRecommendations(userProfile, userHistory);
                setRecommendations(recs);
            } catch (error) {
                console.error('Failed to fetch recommendations:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchRecommendations();
    }, [userHistory]);

    if (isLoading) {
        return (
            <Card className="p-8">
                <div className="flex items-center justify-center">
                    <Loader2 className="h-6 w-6 text-primary animate-spin" />
                    <span className="ml-2 text-secondary-lighter">Analyzing your learning path...</span>
                </div>
            </Card>
        );
    }

    if (recommendations.length === 0) {
        return null;
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-secondary">Recommended for You</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {recommendations.map((rec) => {
                    const course = courses.find(c => c.id === rec.courseId) || {
                        id: rec.courseId,
                        title: `Course ${rec.courseId}`,
                        description: 'Course description',
                        price: '0.005'
                    };

                    return (
                        <Card key={rec.courseId} className="p-6 border-l-4 border-l-primary">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <h3 className="font-bold text-secondary mb-1">{course.title}</h3>
                                    <div className="flex items-center space-x-2 mb-3">
                                        <TrendingUp className="h-4 w-4 text-green-600" />
                                        <span className="text-sm font-medium text-green-600">{rec.matchScore}% Match</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-50 rounded-lg p-3 mb-4">
                                <p className="text-sm text-secondary-lighter italic">
                                    <span className="font-semibold text-secondary">Why this course? </span>
                                    {rec.reason}
                                </p>
                            </div>

                            <Link to={`/course/${course.id}`}>
                                <Button variant="outline" size="sm" className="w-full">
                                    View Course
                                </Button>
                            </Link>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default AICourseRecommender;
