import { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { useBlockchain } from '../contexts/BlockchainContext';
import { Loader2 } from 'lucide-react';

// Mock data for initial development until contract is live
const MOCK_COURSES = [
    {
        id: 1,
        title: 'Introduction to Bitcoin Development',
        description: 'Learn the fundamentals of Bitcoin, blockchain technology, and how to start building decentralized applications.',
        price: '0.005',
        category: 'Beginner',
        enrolledCount: 124,
        duration: '6 weeks',
        image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=600'
    },
    {
        id: 2,
        title: 'Clarity Smart Contracts Masterclass',
        description: 'Master the Clarity language and build secure smart contracts on the Stacks blockchain.',
        price: '0.01',
        category: 'Advanced',
        enrolledCount: 89,
        duration: '8 weeks',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=600'
    },
    {
        id: 3,
        title: 'Building DeFi on Bitcoin',
        description: 'Create decentralized finance applications secured by Bitcoin using Stacks and DLCs.',
        price: '0.015',
        category: 'Expert',
        enrolledCount: 56,
        duration: '10 weeks',
        image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=600'
    }
];

const CoursesPage = () => {
    const { courses, isLoading, refreshCourses } = useBlockchain();
    const [displayCourses, setDisplayCourses] = useState(MOCK_COURSES);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        // Determine whether to use mock data or real data from blockchain
        if (courses && courses.length > 0) {
            setDisplayCourses(courses);
        } else {
            // If blockchain returns empty (no contracts yet), stick to mock
            refreshCourses(); // Try to fetch once on mount
        }
    }, [courses]);

    const filteredCourses = displayCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = ['All', 'Beginner', 'Advanced', 'Expert'];

    return (
        <div className="min-h-screen bg-background py-12">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-display font-bold text-secondary mb-2">Explore Courses</h1>
                        <p className="text-secondary-lighter">Discover the best blockchain education content.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        {/* Search Input */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-full sm:w-64"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Category Filter */}
                        <div className="relative">
                            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <select
                                className="pl-10 pr-8 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary appearance-none bg-white w-full sm:w-auto cursor-pointer"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {isLoading && displayCourses.length === 0 ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="h-8 w-8 text-primary animate-spin" />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCourses.map(course => (
                            <CourseCard key={course.id} course={course} />
                        ))}
                    </div>
                )}

                {filteredCourses.length === 0 && !isLoading && (
                    <div className="text-center py-20 text-secondary-lighter bg-surface rounded-xl border border-dashed border-slate-200">
                        <p>No courses found matching your criteria.</p>
                        <button
                            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
                            className="text-primary hover:underline mt-2 text-sm"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CoursesPage;
