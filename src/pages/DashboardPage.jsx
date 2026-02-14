import { useState, useEffect } from 'react';
import { BookOpen, Award, TrendingUp, Clock, Bitcoin, Users } from 'lucide-react';
import { useWallet } from '../contexts/WalletContext';
import { useBlockchain } from '../contexts/BlockchainContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import AICourseRecommender from '../components/AICourseRecommender';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
    const { userData, connectWallet } = useWallet();
    const { courses } = useBlockchain();
    const [activeTab, setActiveTab] = useState('learning'); // learning | teaching

    if (!userData) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center p-8 bg-surface rounded-xl shadow-sm border border-slate-200 max-w-md">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                        <BookOpen className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-secondary mb-2">Connect Your Wallet</h2>
                    <p className="text-secondary-lighter mb-8">
                        Access your courses, certificates, and instructor dashboard by connecting your Xverse wallet.
                    </p>
                    <Button onClick={connectWallet} className="w-full py-3">
                        Connect Wallet
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-secondary mb-2">My Dashboard</h1>
                        <p className="text-secondary-lighter">Welcome back, <span className="font-mono text-primary">{userData.profile.stxAddress.testnet.slice(0, 6)}...</span></p>
                    </div>

                    <div className="flex bg-surface p-1 rounded-lg border border-slate-200">
                        <button
                            onClick={() => setActiveTab('learning')}
                            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'learning'
                                ? 'bg-slate-100 text-secondary shadow-sm'
                                : 'text-secondary-lighter hover:text-secondary'
                                }`}
                        >
                            My Learning
                        </button>
                        <button
                            onClick={() => setActiveTab('teaching')}
                            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'teaching'
                                ? 'bg-slate-100 text-secondary shadow-sm'
                                : 'text-secondary-lighter hover:text-secondary'
                                }`}
                        >
                            Instructor
                        </button>
                    </div>
                </div>

                {activeTab === 'learning' ? (
                    <div className="space-y-8">
                        {/* Stats Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="flex items-center space-x-4">
                                <div className="bg-blue-100 p-3 rounded-lg">
                                    <BookOpen className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Courses Enrolled</p>
                                    <p className="text-2xl font-bold text-secondary">3</p>
                                </div>
                            </Card>
                            <Card className="flex items-center space-x-4">
                                <div className="bg-green-100 p-3 rounded-lg">
                                    <CheckCircleIcon className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Completed</p>
                                    <p className="text-2xl font-bold text-secondary">1</p>
                                </div>
                            </Card>
                            <Card className="flex items-center space-x-4">
                                <div className="bg-purple-100 p-3 rounded-lg">
                                    <Award className="h-6 w-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Certificates</p>
                                    <p className="text-2xl font-bold text-secondary">1</p>
                                </div>
                            </Card>
                        </div>

                        {/* AI Recommendations */}
                        <AICourseRecommender userHistory={[{ id: 1, status: 'in-progress' }]} />

                        {/* Enrolled Courses */}
                        <div>
                            <h2 className="text-xl font-bold text-secondary mb-4">Continue Learning</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Mock enrolled course */}
                                <Link to="/course/1" className="block group">
                                    <Card className="h-full hover:shadow-md transition-all">
                                        <div className="h-40 bg-slate-200 rounded-lg mb-4 overflow-hidden relative">
                                            <img
                                                src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=600"
                                                alt="Course"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm p-2">
                                                <div className="w-full bg-slate-700/50 rounded-full h-1.5 overflow-hidden">
                                                    <div className="bg-primary h-full rounded-full" style={{ width: '45%' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-secondary mb-2 group-hover:text-primary transition-colors">Introduction to Bitcoin Development</h3>
                                        <div className="flex items-center justify-between text-xs text-secondary-lighter">
                                            <span>6/12 Modules</span>
                                            <span>45% Complete</span>
                                        </div>
                                    </Card>
                                </Link>

                                {/* Empty State / Explore */}
                                <Link to="/courses" className="block h-full">
                                    <div className="h-full border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 text-center hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer">
                                        <div className="bg-slate-100 p-3 rounded-full mb-3">
                                            <BookOpen className="h-6 w-6 text-slate-400" />
                                        </div>
                                        <h3 className="font-medium text-secondary mb-1">Browse More Courses</h3>
                                        <p className="text-sm text-secondary-lighter">Find your next blockchain skill</p>
                                    </div>
                                </Link>
                            </div>
                        </div>

                        {/* Certificates */}
                        <div>
                            <h2 className="text-xl font-bold text-secondary mb-4">My Certificates</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {/* Mock Certificate */}
                                <div className="bg-surface border border-slate-200 rounded-xl p-6 flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-primary/10 p-3 rounded-lg">
                                            <Award className="h-8 w-8 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-secondary">Clarity Fundamentals</h3>
                                            <p className="text-sm text-secondary-lighter">Issued on Jan 15, 2026</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">View NFT</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {/* Instructor Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <Card className="flex items-center space-x-4">
                                <div className="bg-orange-100 p-3 rounded-lg">
                                    <Bitcoin className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Total Earnings</p>
                                    <p className="text-2xl font-bold text-secondary">0.15 BTC</p>
                                </div>
                            </Card>
                            <Card className="flex items-center space-x-4">
                                <div className="bg-blue-100 p-3 rounded-lg">
                                    <Users className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Total Students</p>
                                    <p className="text-2xl font-bold text-secondary">428</p>
                                </div>
                            </Card>
                            <Card className="flex items-center space-x-4">
                                <div className="bg-purple-100 p-3 rounded-lg">
                                    <BookOpen className="h-6 w-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-sm text-secondary-lighter">Active Courses</p>
                                    <p className="text-2xl font-bold text-secondary">3</p>
                                </div>
                            </Card>
                        </div>

                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold text-secondary">My Courses</h2>
                            <Link to="/teach">
                                <Button>Create New Course</Button>
                            </Link>
                        </div>

                        <div className="bg-surface border border-slate-200 rounded-xl overflow-hidden">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-4 font-medium text-secondary">Course Title</th>
                                        <th className="px-6 py-4 font-medium text-secondary">Price</th>
                                        <th className="px-6 py-4 font-medium text-secondary">Enrolled</th>
                                        <th className="px-6 py-4 font-medium text-secondary">Status</th>
                                        <th className="px-6 py-4 font-medium text-secondary text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {[1, 2, 3].map((i) => (
                                        <tr key={i} className="hover:bg-slate-50/50">
                                            <td className="px-6 py-4 text-secondary font-medium">Bitcoin Development {i}</td>
                                            <td className="px-6 py-4 text-secondary-lighter">0.01 BTC</td>
                                            <td className="px-6 py-4 text-secondary-lighter">12{i}</td>
                                            <td className="px-6 py-4">
                                                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">Active</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button className="text-primary hover:text-primary-hover font-medium">Manage</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

function CheckCircleIcon({ className }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
    );
}

export default DashboardPage;
