import { motion } from 'framer-motion';
import { User, Mail, Github, Linkedin, Briefcase, Globe, Code2, Database } from 'lucide-react';

const About = () => {

    const skills = [
        { name: 'Machine Learning', icon: <Database className="w-5 h-5" /> },
        { name: 'Python Mastery', icon: <Code2 className="w-5 h-5" /> },
        { name: 'Web Development', icon: <Globe className="w-5 h-5" /> },
        { name: 'Automation', icon: <Briefcase className="w-5 h-5" /> },
    ];

    return (
        <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 mb-8 text-center"
                >
                    <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <User className="w-10 h-10 text-primary-600" />
                    </div>
                    <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">Saeer Jan</h1>
                    <p className="text-xl text-primary-600 font-medium mb-4">ML Engineer | Python Tutor | Web Creator</p>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        Passionate about leveraging technology to solve complex problems and empower others. I bridge the gap between heavy Machine Learning algorithms and elegant, user-friendly experiences.
                    </p>
                </motion.div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Journey Section */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full"
                        >
                            <div className="flex items-center space-x-3 mb-6">
                                <Briefcase className="w-6 h-6 text-secondary-500" />
                                <h2 className="text-2xl font-bold text-gray-900">What I Do</h2>
                            </div>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                I empower businesses and individuals through a unique blend of services:
                            </p>
                            <ul className="space-y-3">
                                {skills.map((skill) => (
                                    <li key={skill.name} className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                                        <span className="text-primary-500 mr-3">{skill.icon}</span>
                                        {skill.name}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Connect Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full"
                    >
                        <div className="flex items-center space-x-3 mb-6">
                            <Mail className="w-6 h-6 text-primary-500" />
                            <h2 className="text-2xl font-bold text-gray-900">Let's Connect</h2>
                        </div>
                        <p className="text-gray-600 mb-8">
                            Check out my portfolio for a deeper dive into my projects, or connect with me on social media.
                        </p>

                        <div className="space-y-4">
                            <a href="https://saeer-jan.github.io/" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <Globe className="w-5 h-5 text-purple-600 mr-3 group-hover:text-purple-800" />
                                <span className="font-medium text-gray-700">Official Portfolio</span>
                            </a>
                            <a href="https://github.com/Saeer-jan" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <Github className="w-5 h-5 text-gray-700 mr-3 group-hover:text-black" />
                                <span className="font-medium text-gray-700">GitHub Profile</span>
                            </a>
                            <a href="https://www.linkedin.com/in/umainazeer/" target="_blank" rel="noopener noreferrer" className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <Linkedin className="w-5 h-5 text-blue-700 mr-3 group-hover:text-blue-900" />
                                <span className="font-medium text-gray-700">LinkedIn Profile</span>
                            </a>
                            <a href="mailto:hello@example.com" className="flex items-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group">
                                <Mail className="w-5 h-5 text-red-500 mr-3 group-hover:text-red-700" />
                                <span className="font-medium text-gray-700">Get in Touch</span>
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default About;
