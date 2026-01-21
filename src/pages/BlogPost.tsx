import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag, Share2 } from 'lucide-react';
import { posts } from '../data/posts';

const BlogPost = () => {
    const { id } = useParams();
    const post = posts.find(p => p.id === id);

    if (!post) {
        return <Navigate to="/blog" replace />; // Or a 404 component
    }

    return (
        <article className="pt-32 pb-20 min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Link */}
                <Link to="/blog" className="inline-flex items-center text-gray-500 hover:text-primary-600 transition-colors mb-8 group">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Diary
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${post.category === 'technical'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-orange-100 text-orange-700'
                            }`}>
                            {post.category}
                        </span>
                        <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1.5" />
                            {post.date}
                        </div>
                        <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1.5" />
                            {post.readTime}
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-8 leading-tight">
                        {post.title}
                    </h1>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-2xl overflow-hidden shadow-xl mb-12 aspect-video"
                >
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="prose prose-lg prose-indigo max-w-none bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100/50"
                >
                    {/* Simple markdown-like rendering for our split content */}
                    {post.content.split('\n').map((line, index) => {
                        if (line.startsWith('## ')) {
                            return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{line.replace('## ', '')}</h2>;
                        }
                        if (line.startsWith('### ')) {
                            return <h3 key={index} className="text-xl font-bold mt-6 mb-3">{line.replace('### ', '')}</h3>;
                        }
                        if (line.startsWith('1. ')) {
                            return <li key={index} className="ml-4 list-decimal marker:text-primary-600 pl-2 mb-2">{line.replace('1. ', '')}</li>;
                        }
                        if (line.trim() === '') {
                            return <br key={index} />;
                        }
                        return <p key={index} className="mb-4 text-gray-700 leading-relaxed">{line}</p>;
                    })}

                    <div className="mt-12 pt-8 border-t border-gray-100">
                        <h4 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wider">Tags</h4>
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map(tag => (
                                <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700">
                                    <Tag className="w-3 h-3 mr-2 opacity-50" />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Footer / Share */}
                <div className="mt-12 text-center">
                    <button className="inline-flex items-center px-6 py-3 border border-gray-300 rounded-full text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share this story
                    </button>
                </div>
            </div>
        </article>
    );
};

export default BlogPost;
