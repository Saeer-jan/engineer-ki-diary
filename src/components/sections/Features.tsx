import { motion } from 'framer-motion';
import { Brain, BookOpen, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    {
        icon: <Brain className="w-8 h-8 text-white" />,
        title: 'Vision Lab',
        description: 'Explore interactive Machine Learning models and computer vision experiments right in your browser.',
        color: 'bg-blue-500',
        link: '/lab',
        delay: 0
    },
    {
        icon: <BookOpen className="w-8 h-8 text-white" />,
        title: 'Technical Diary',
        description: 'Deep dives into engineering challenges, system design patterns, and coding tutorials.',
        color: 'bg-teal-500',
        link: '/blog',
        delay: 0.1
    },
    {
        icon: <Heart className="w-8 h-8 text-white" />,
        title: 'Visual Storytelling',
        description: 'Personal stories and experiences from the journey of an engineer, visualizing emotions.',
        color: 'bg-orange-500',
        link: '/blog', // Assuming mixed content or separate section
        delay: 0.2
    }
];

const Features = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">
                        Explore the Platform
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A unique blend of technical excellence and personal expression.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: feature.delay }}
                            className="group relative p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 mb-6 leading-relaxed">
                                {feature.description}
                            </p>

                            <Link
                                to={feature.link}
                                className="inline-flex items-center text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors"
                            >
                                Learn more
                                <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
