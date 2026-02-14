import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Users, Bitcoin, CheckCircle, PlayCircle, FileText, Lock } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import TransactionStatus from '../components/TransactionStatus';
import { useWallet } from '../contexts/WalletContext';
import { useBlockchain } from '../contexts/BlockchainContext';
import { blockchainService } from '../services/blockchain';

// Mock data (replace with contract fetch)
const MOCK_COURSE = {
    id: 1,
    title: 'Introduction to Bitcoin Development',
    description: 'Learn the fundamentals of Bitcoin, blockchain technology, and how to start building decentralized applications. This comprehensive course covers everything from the history of money to writing your first smart contract.',
    price: '0.005',
    instructor: 'Satoshi Nakamoto',
    duration: '6 weeks',
    enrolledCount: 124,
    curriculum: [
        { title: 'Module 1: History of Money', type: 'video', duration: '45 min' },
        { title: 'Module 2: How Bitcoin Works', type: 'video', duration: '60 min' },
        { title: 'Module 3: Wallets & Keys', type: 'quiz', duration: '30 min' },
        { title: 'Module 4: Transactions & Script', type: 'video', duration: '50 min' },
        { title: 'Module 5: Mining & Consensus', type: 'video', duration: '55 min' },
        { title: 'Module 6: Building on Layers', type: 'project', duration: '2 hours' },
    ]
};

const CourseDetailPage = () => {
    const { id } = useParams();
    const { userData, connectWallet } = useWallet();
    const { enrollInCourse, txStatus, resetTxStatus } = useBlockchain();
    const [course, setCourse] = useState(MOCK_COURSE); // fetch based on ID
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const checkEnrollment = async () => {
            if (userData && course) {
                // In real app, call contract
                // const status = await blockchainService.getEnrollmentStatus(course.id, userData.profile.stxAddress.testnet);
                // setIsEnrolled(status);

                // Mock for now:
                // setIsEnrolled(true); // Toggle to test enrolled view
            }
            setIsLoading(false);
        };

        checkEnrollment();
    }, [userData, course]);

    const handleEnroll = async () => {
        if (!userData) {
            connectWallet();
            return;
        }
        await enrollInCourse(course.id, course.price);
    };

    // If transaction succeeds, mark as enrolled locally
    useEffect(() => {
        if (txStatus.status === 'success') {
            setIsEnrolled(true);
        }
    }, [txStatus.status]);

    if (!course) return <div className="p-20 text-center">Course not found</div>;

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container-custom">
                {/* Breadcrumb */}
                <Link to="/courses" className="text-sm text-secondary-lighter hover:text-primary mb-6 inline-block">
                    &larr; Back to Courses
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
                                {course.title}
                            </h1>
                            <p className="text-secondary-lighter text-lg leading-relaxed">
                                {course.description}
                            </p>
                        </div>

                        {/* Curriculum */}
                        <Card>
                            <h3 className="text-xl font-bold text-secondary mb-6">Course Curriculum</h3>
                            <div className="space-y-4">
                                {course.curriculum.map((module, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50 hover:bg-slate-100 transition-colors"
                                    >
                                        <div className="flex items-center space-x-3">
                                            {isEnrolled ? (
                                                <PlayCircle className="h-5 w-5 text-primary" />
                                            ) : (
                                                <Lock className="h-4 w-4 text-slate-400" />
                                            )}
                                            <span className={isEnrolled ? "text-secondary font-medium" : "text-slate-500"}>
                                                {module.title}
                                            </span>
                                        </div>
                                        <span className="text-xs text-slate-400 font-medium">{module.duration}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Instructor */}
                        <Card>
                            <h3 className="text-xl font-bold text-secondary mb-4">Your Instructor</h3>
                            <div className="flex items-start space-x-4">
                                <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-secondary">
                                    SN
                                </div>
                                <div>
                                    <h4 className="font-bold text-secondary">{course.instructor}</h4>
                                    <p className="text-sm text-secondary-lighter mt-1">
                                        Blockchain pioneer and educator. Dedicated to spreading knowledge about decentralized technologies.
                                    </p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar / Enrollment Card */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-24">
                            <Card className="border-t-4 border-t-primary">
                                {!isEnrolled ? (
                                    <>
                                        <div className="mb-6">
                                            <span className="text-sm text-secondary-lighter">Price</span>
                                            <div className="flex items-center space-x-2 text-3xl font-bold text-secondary mt-1">
                                                <Bitcoin className="h-8 w-8 text-primary" />
                                                <span>{course.price}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4 mb-6">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-secondary-lighter flex items-center gap-2">
                                                    <Clock className="h-4 w-4" /> Duration
                                                </span>
                                                <span className="font-medium text-secondary">{course.duration}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-secondary-lighter flex items-center gap-2">
                                                    <Users className="h-4 w-4" /> Enrolled
                                                </span>
                                                <span className="font-medium text-secondary">{course.enrolledCount} students</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-secondary-lighter flex items-center gap-2">
                                                    <CheckCircle className="h-4 w-4" /> Certificate
                                                </span>
                                                <span className="font-medium text-secondary">NFT Included</span>
                                            </div>
                                        </div>

                                        {txStatus.status !== 'idle' && (
                                            <TransactionStatus
                                                status={txStatus.status}
                                                hash={txStatus.hash}
                                                error={txStatus.error}
                                                onRetry={handleEnroll}
                                                className="mb-4"
                                            />
                                        )}

                                        {(txStatus.status === 'idle' || txStatus.status === 'error') && (
                                            <Button
                                                onClick={handleEnroll}
                                                className="w-full py-3 text-lg"
                                                isLoading={txStatus.status === 'pending' || txStatus.status === 'confirming'}
                                            >
                                                Enroll Now
                                            </Button>
                                        )}

                                        <p className="text-xs text-center text-slate-400 mt-4">
                                            Secured by Stacks Smart Contracts
                                        </p>
                                    </>
                                ) : (
                                    <div className="text-center py-8">
                                        <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <CheckCircle className="h-8 w-8 text-green-600" />
                                        </div>
                                        <h3 className="text-xl font-bold text-green-700 mb-2">You are enrolled!</h3>
                                        <p className="text-secondary-lighter text-sm mb-6">
                                            Access your course content and start learning.
                                        </p>
                                        <Button className="w-full">
                                            Start Learning
                                        </Button>
                                    </div>
                                )}
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
