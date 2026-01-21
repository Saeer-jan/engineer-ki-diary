import { motion } from 'framer-motion';
import { ArrowRight, Code, Cpu, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-50 via-white to-white" />
                <div className="absolute top-20 right-0 w-96 h-96 bg-secondary-100 rounded-full blur-3xl opacity-50 animate-pulse" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary-50 border border-primary-100 rounded-full px-4 py-1.5 mb-6">
                            <Sparkles className="w-4 h-4 text-primary-600" />
                            <span className="text-sm font-medium text-primary-700">
                                Welcome to the Future of Learning
                            </span>
                        </div>

                        <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight text-gray-900 mb-6">
                            Code Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-500">
                                Vision
                            </span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                            A platform merging technical depth with personal growth. Explore interactive labs, reading diaries, and visionary projects.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/lab"
                                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
                            >
                                Start Exploring
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link
                                to="/about"
                                className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                            >
                                Learn More
                            </Link>
                        </div>
                    </motion.div>

                    {/* Visual Content (Profile Image) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 group max-w-md mx-auto aspect-[3/4]">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                            <img
                                src="/images/profile.jpg"
                                alt="Saeer Jan - ML Engineer"
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg flex items-center gap-3"
                            >
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-sm font-semibold text-gray-800">Open to Work</span>
                            </motion.div>
                        </div>

                        {/* Floating Icons */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute -right-8 top-12 bg-white p-4 rounded-xl shadow-lg z-20"
                        >
                            <Cpu className="w-8 h-8 text-primary-600" />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 20, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            className="absolute -left-8 bottom-12 bg-white p-4 rounded-xl shadow-lg z-20"
                        >
                            <Code className="w-8 h-8 text-secondary-500" />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
