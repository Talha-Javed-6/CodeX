"use client";

import { FileCode, Play, Sparkles, Box, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: FileCode,
      title: "Create a Notebook",
      description: "Start with a blank notebook or choose from our gallery of templates. No installation or setup required.",
      color: "emerald",
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50"
    },
    {
      number: "02",
      icon: Play,
      title: "Write & Execute Code",
      description: "Write Python code, add markdown notes, and run your cells instantly with powerful cloud computing resources.",
      color: "indigo",
      gradient: "from-indigo-600 to-blue-600",
      bgGradient: "from-indigo-50 to-blue-50"
    },
    {
      number: "03",
      icon: Sparkles,
      title: "Experiment & Visualize",
      description: "Use pre-installed libraries for data visualization, machine learning, and deep learning. See results in real-time.",
      color: "purple",
      gradient: "from-purple-600 to-fuchsia-600",
      bgGradient: "from-purple-50 to-fuchsia-50"
    },
    {
      number: "04",
      icon: Box, // Requires import: import { Box } from 'lucide-react';
      title: "Run Simulations",
      description: "Execute complex 3D, physics, or data simulations with high-performance computing resources.",
      color: "cyan",
      gradient: "from-cyan-500 to-blue-500",
      bgGradient: "from-cyan-50 to-blue-50"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-purple-50/30 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4 border border-blue-200">
            <Play className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">Simple Process</span>
          </div> */}
          
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Get started with Codex in four simple steps. From creating your first notebook 
            to sharing your breakthrough discoveries.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-emerald-200 via-indigo-200 via-purple-200 to-cyan-200 transform -translate-y-1/2 z-0"></div>
          
          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              
              return (
                <div key={index} className="relative">
                  {/* Step Card */}
                  <div className="group relative bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-transparent transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                    
                    {/* Gradient border on hover */}
                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 p-[2px]`}>
                      <div className="w-full h-full bg-white rounded-3xl"></div>
                    </div>
                    
                    {/* Step Number Badge */}
                    <div className={`absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300`}>
                      <span className="text-white font-black text-xl">{step.number}</span>
                    </div>
                    
                    {/* Icon Container */}
                    <div className={`bg-gradient-to-br ${step.bgGradient} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-10 h-10 bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`} strokeWidth={2.5} />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:bg-gradient-to-br group-hover:from-gray-900 group-hover:to-gray-700 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {step.description}
                    </p>
                    
                    {/* Arrow indicator for next step */}
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute -right-12 top-1/2 transform -translate-y-1/2">
                        <ArrowRight className={`w-8 h-8 text-gray-300 group-hover:text-${step.color}-500 transition-colors duration-300`} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 rounded-3xl p-12 text-center relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-bold text-white mb-4">
              Ready to Start Building?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join millions of developers, researchers, and data scientists using CodeX 
              to bring their ideas to life.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              {/* Create Notebook Button */}
              <button 
                onClick={() => window.open('http://controller:8000', '_blank')}
                className="group relative px-8 py-4 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/40">
                <span className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 opacity-100 transition-all duration-300"></span>
                <span className="relative flex items-center space-x-2 text-white transition-colors duration-300 text-lg">
                  <FileCode className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Create Your First Notebook</span>
                </span>
                <span className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}