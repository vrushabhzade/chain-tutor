import { Users, Clock, Bitcoin } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from './ui/Card';
import Button from './ui/Button';
import { useWallet } from '../contexts/WalletContext';
import { useBlockchain } from '../contexts/BlockchainContext';

const CourseCard = ({ course }) => {
    const { userData, connectWallet } = useWallet();
    const { enrollInCourse, txStatus } = useBlockchain();

    const handleEnroll = async (e) => {
        e.preventDefault();
        if (!userData) {
            connectWallet();
            return;
        }
        // Convert BTC price to micro-STX or similar unit if needed
        // For now passing raw price
        enrollInCourse(course.id, course.price);
    };

    const isPending = txStatus.status === 'pending' || txStatus.status === 'confirming';

    return (
        <Link to={`/course/${course.id}`} className="block h-full">
            <Card className="h-full flex flex-col p-0 overflow-hidden group">
                {/* Course Image */}
                <div className="relative h-48 bg-slate-200 overflow-hidden">
                    <img
                        src={course.image || 'https://placehold.co/600x400/F7931A/white?text=Bitcoin+Course'}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-secondary shadow-sm">
                        {course.category || 'Development'}
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-xl font-bold text-secondary mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {course.title}
                    </h3>

                    <p className="text-secondary-lighter text-sm mb-4 line-clamp-2 flex-1">
                        {course.description}
                    </p>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-secondary-lighter mb-6">
                        <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{course.enrolledCount || 0} enrolled</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{course.duration || '4 weeks'}</span>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                        <div className="flex items-center space-x-1 text-primary font-bold">
                            <Bitcoin className="h-5 w-5" />
                            <span>{course.price} BTC</span>
                        </div>

                        <Button
                            size="sm"
                            onClick={handleEnroll}
                            isLoading={isPending}
                            className="px-6"
                        >
                            Enroll
                        </Button>
                    </div>
                </div>
            </Card>
        </Link>
    );
};

export default CourseCard;
