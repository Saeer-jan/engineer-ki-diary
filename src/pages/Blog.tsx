import { useState } from 'react';
import { posts } from '../data/posts';
import BlogCard from '../components/blog/BlogCard';
import { BookOpen, Code, Feather } from 'lucide-react';

const Blog = () => {
    const [filter, setFilter] = useState<'all' | 'technical' | 'personal'>('all');

    const filteredPosts = posts.filter(post =>
        filter === 'all' ? true : post.category === filter
    );

    return (
        <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16 px-4">
                    <h1 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
                        Engineer Ki Diary
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                        Documenting the journey of bugs, breakthroughs, and the human side of code.
                    </p>

                    {/* Filters */}
                    <div className="inline-flex bg-white p-1.5 rounded-xl shadow-sm border border-gray-100">
                        <button
                            onClick={() => setFilter('all')}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all'
                                ? 'bg-gray-900 text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <BookOpen className="w-4 h-4 mr-2" />
                            All Entries
                        </button>
                        <button
                            onClick={() => setFilter('technical')}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'technical'
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <Code className="w-4 h-4 mr-2" />
                            Technical Logs
                        </button>
                        <button
                            onClick={() => setFilter('personal')}
                            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'personal'
                                ? 'bg-orange-500 text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <Feather className="w-4 h-4 mr-2" />
                            Visual Stories
                        </button>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post, index) => (
                        <BlogCard key={post.id} post={post} index={index} />
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="text-center py-20 text-gray-500">
                        <p>No posts found for this category yet.</p>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Blog;
