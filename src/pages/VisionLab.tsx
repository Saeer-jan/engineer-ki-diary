import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Scan, CheckCircle, Smartphone, Database, ArrowRight } from 'lucide-react';

const VisionLab = () => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const simulateAnalysis = () => {
        setIsAnalyzing(true);
        setResult(null);
        setTimeout(() => {
            setIsAnalyzing(false);
            setResult('Frontal View (99.3% Confidence)');
        }, 2000);
    };

    return (
        <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
                        Vision Lab
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        An interactive playground for Machine Learning models and computer vision experiments.
                        Experience the power of ResNet50 and Transfer Learning firsthand.
                    </p>
                </div>

                {/* Featured Demo: Face Classifier */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 mb-20"
                >
                    <div className="grid md:grid-cols-2">
                        {/* Control Panel */}
                        <div className="p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-100">
                            <div className="mb-8">
                                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-4">
                                    <Scan className="w-4 h-4" />
                                    <span>Live Demo</span>
                                </div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Face View Classifier</h2>
                                <p className="text-gray-600 mb-6">
                                    This model uses a **ResNet50** architecture trained on thousands of facial images to determine the orientation of a face (Frontal, Profile, etc.) with **99.3% accuracy**.
                                </p>
                            </div>

                            <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-100 transition-colors cursor-pointer group" onClick={simulateAnalysis}>
                                <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                    <Upload className="w-8 h-8 text-primary-500" />
                                </div>
                                <p className="font-medium text-gray-900 mb-1">Click to Simulate Upload</p>
                                <p className="text-sm text-gray-500">Supports JPG, PNG (Demo Mode)</p>
                            </div>
                        </div>

                        {/* Analysis Visualization */}
                        <div className="bg-gray-900 p-10 flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20">
                                {/* Abstract grid background could go here */}
                                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-black"></div>
                            </div>

                            <div className="relative z-10 text-center">
                                {isAnalyzing ? (
                                    <div className="space-y-6">
                                        <div className="w-20 h-20 border-4 border-blue-500 border-t-white rounded-full animate-spin mx-auto"></div>
                                        <p className="text-blue-200 font-mono animate-pulse">Running Inference...</p>
                                    </div>
                                ) : result ? (
                                    <motion.div
                                        initial={{ scale: 0.9, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20"
                                    >
                                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                                        <h3 className="text-2xl font-bold text-white mb-2">Analysis Complete</h3>
                                        <div className="text-4xl font-mono text-blue-400 font-bold mb-2">{result}</div>
                                        <p className="text-gray-400">Inference Time: 45ms</p>
                                    </motion.div>
                                ) : (
                                    <div className="text-gray-500">
                                        <Scan className="w-24 h-24 mx-auto mb-4 opacity-20" />
                                        <p>Waiting for input...</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Other Projects Checklist */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                            <Smartphone className="w-6 h-6 text-orange-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">E-commerce Platform</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            A custom WordPress solution that drove a 2000% increase in online sales.
                        </p>
                        <div className="flex items-center text-sm font-medium text-orange-600">
                            Case Study Coming Soon
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                            <Database className="w-6 h-6 text-green-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Data Automation Suite</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            Python scripts that reduced data processing time by 80% for enterprise clients.
                        </p>
                        <div className="flex items-center text-sm font-medium text-green-600">
                            View Code
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-gray-50">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-white group-hover:scale-110 transition-all">
                            <ArrowRight className="w-6 h-6 text-gray-400 group-hover:text-gray-900" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">View All Projects</h3>
                        <p className="text-sm text-gray-500">Visit my main portfolio</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default VisionLab;
