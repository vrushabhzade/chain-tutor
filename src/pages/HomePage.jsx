import { ArrowRight, BookOpen, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-surface relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
                <div className="container-custom relative z-10">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-secondary mb-6 animate-fade-in">
                            Master Blockchain Development with <span className="text-primary">Bitcoin</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto animate-slide-up">
                            The first decentralized education platform built on Stacks. Learn, build, and earn NFT certificates secured by Bitcoin.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <Link to="/courses" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 text-lg px-8 py-3">
                                Explore Courses <ArrowRight className="h-5 w-5" />
                            </Link>
                            <Link to="/teach" className="btn-outline w-full sm:w-auto text-lg px-8 py-3">
                                Become Instructor
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Background blobs */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
                    <div className="absolute top-40 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl opacity-50"></div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-white border-y border-slate-100 py-12">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { label: 'Active Students', value: '1,200+' },
                            { label: 'Courses', value: '45+' },
                            { label: 'Instructors', value: '20+' },
                            { label: 'Certificates', value: '850+' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <div className="text-3xl font-display font-bold text-secondary mb-1">{stat.value}</div>
                                <div className="text-sm text-secondary-lighter uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-background">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-secondary mb-4">Why learn with ChainTutor?</h2>
                        <p className="text-secondary-lighter max-w-2xl mx-auto">
                            We combine professional education with Web3 technology to provide verifiable credentials.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <ShieldCheck className="h-8 w-8 text-primary" />,
                                title: 'Verifiable Certificates',
                                desc: 'Earn NFT certificates secured by the Bitcoin blockchain upon course completion.'
                            },
                            {
                                icon: <Zap className="h-8 w-8 text-primary" />,
                                title: 'Instant Payments',
                                desc: 'Smart contracts handle instant enrollment and automated instructor payouts.'
                            },
                            {
                                icon: <BookOpen className="h-8 w-8 text-primary" />,
                                title: 'Expert Curriculum',
                                desc: 'High-quality courses on Clarity, Stacks, and Bitcoin development.'
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="card p-8 hover:-translate-y-1 transition-transform">
                                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                                <p className="text-secondary-lighter leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
