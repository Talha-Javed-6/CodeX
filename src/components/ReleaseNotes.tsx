// "use client";

// import { Sparkles, Zap, Bug, Wrench, Star, Calendar, Tag, CheckCircle2, ArrowRight } from 'lucide-react';
// import { useState } from 'react';

// export default function ReleaseNotes() {
//   const [selectedVersion, setSelectedVersion] = useState('all');

//   const releases = [
//     {
//       version: "2.5.0",
//       date: "January 15, 2026",
//       type: "major",
//       tag: "Latest",
//       highlights: [
//         "Enhanced GPU allocation system",
//         "New Python 3.12 support",
//         "Improved notebook sharing"
//       ],
//       features: [
//         {
//           title: "Advanced GPU Queue Management",
//           description: "Smart GPU allocation with priority queuing system for faster compute access."
//         },
//         {
//           title: "Python 3.12 Environment",
//           description: "Full support for Python 3.12 with all latest packages and libraries pre-installed."
//         },
//         {
//           title: "Real-time Collaboration",
//           description: "Multiple users can now edit notebooks simultaneously with live cursor tracking."
//         }
//       ],
//       improvements: [
//         "40% faster notebook loading times",
//         "Reduced memory usage by 25%",
//         "Enhanced code autocomplete accuracy",
//         "Improved error messages and debugging tools"
//       ],
//       bugFixes: [
//         "Fixed GPU memory leak in long-running sessions",
//         "Resolved notebook export formatting issues",
//         "Fixed authentication timeout problems",
//         "Corrected plot rendering in dark mode"
//       ]
//     },
//     {
//       version: "2.4.1",
//       date: "December 20, 2025",
//       type: "minor",
//       tag: "Stable",
//       highlights: [
//         "Critical security patches",
//         "Performance optimizations",
//         "Bug fixes"
//       ],
//       features: [
//         {
//           title: "Enhanced Security",
//           description: "Updated authentication system with 2FA support and improved session management."
//         }
//       ],
//       improvements: [
//         "Optimized database queries for 30% faster response",
//         "Improved UI responsiveness on mobile devices",
//         "Better error handling and recovery"
//       ],
//       bugFixes: [
//         "Fixed file upload issues with large datasets",
//         "Resolved kernel restart problems",
//         "Fixed CSS rendering bugs in Firefox"
//       ]
//     },
//     {
//       version: "2.4.0",
//       date: "November 10, 2025",
//       type: "major",
//       tag: "Stable",
//       highlights: [
//         "TensorFlow 2.15 integration",
//         "New data visualization tools",
//         "Workspace improvements"
//       ],
//       features: [
//         {
//           title: "TensorFlow 2.15 Support",
//           description: "Latest TensorFlow version with improved GPU utilization and new ML operations."
//         },
//         {
//           title: "Interactive Data Visualizations",
//           description: "New charting library with 20+ chart types and real-time data updates."
//         },
//         {
//           title: "Custom Workspace Layouts",
//           description: "Personalize your workspace with draggable panels and saved configurations."
//         }
//       ],
//       improvements: [
//         "Enhanced code editor with better syntax highlighting",
//         "Faster notebook save operations",
//         "Improved package installation speed"
//       ],
//       bugFixes: [
//         "Fixed markdown rendering issues",
//         "Resolved GPU allocation race conditions",
//         "Fixed notebook download corruptions"
//       ]
//     }
//   ];

//   const filteredReleases = selectedVersion === 'all' 
//     ? releases 
//     : releases.filter(r => r.type === selectedVersion);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      
//       {/* Hero Section */}
//       <section className="relative pt-32 pb-20 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 opacity-50"></div>
//         <div className="absolute inset-0">
//           <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl animate-float"></div>
//           <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl animate-float-delayed"></div>
//           <div className="absolute top-40 right-32 w-48 h-48 bg-indigo-300/20 rounded-full blur-3xl animate-float-slow"></div>
//         </div>
        
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full mb-6 border border-purple-200 animate-fadeInDown">
//             <Sparkles className="w-4 h-4 text-purple-600 animate-spin-slow" />
//             <span className="text-sm font-semibold text-purple-700">What's New</span>
//           </div>
          
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-6 animate-fadeInUp">
//             <span className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent animate-gradient-shift">
//               Release Notes
//             </span>
//           </h1>
          
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed animate-fadeInUp" style={{animationDelay: '0.2s'}}>
//             Stay updated with the latest features, improvements, and bug fixes in Codex Platform.
//             We're constantly working to make your coding experience better.
//           </p>
//         </div>
//       </section>

//       {/* Filter Tabs */}
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
//         <div className="flex justify-center space-x-4">
//           {[
//             { id: 'all', label: 'All Releases', icon: Star },
//             { id: 'major', label: 'Major Updates', icon: Zap },
//             { id: 'minor', label: 'Minor Updates', icon: Wrench }
//           ].map((tab, idx) => (
//             <button
//               key={tab.id}
//               onClick={() => setSelectedVersion(tab.id)}
//               className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 transform animate-fadeInUp ${
//                 selectedVersion === tab.id
//                   ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-110 animate-bounce-subtle'
//                   : 'bg-white text-gray-600 hover:bg-gray-50 border-2 border-gray-200 hover:scale-105'
//               }`}
//               style={{animationDelay: `${idx * 0.1}s`}}
//             >
//               <div className="flex items-center space-x-2">
//                 <tab.icon className={`w-5 h-5 ${selectedVersion === tab.id ? 'animate-pulse' : ''}`} />
//                 <span>{tab.label}</span>
//               </div>
//             </button>
//           ))}
//         </div>
//       </section>

//       {/* Release Timeline */}
//       <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
//         <div className="relative">
//           {/* Timeline Line */}
//           <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-indigo-500 hidden md:block"></div>

//           {/* Release Cards */}
//           <div className="space-y-12">
//             {filteredReleases.map((release, index) => (
//               <div key={index} className="relative animate-fadeIn" style={{animationDelay: `${index * 0.1}s`}}>
                
//                 {/* Timeline Dot */}
//                 <div className="absolute left-6 w-5 h-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

//                 {/* Release Card */}
//                 <div className="md:ml-20 bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                  
//                   {/* Card Header */}
//                   <div className={`px-8 py-6 ${
//                     release.type === 'major' 
//                       ? 'bg-gradient-to-r from-purple-600 to-blue-600' 
//                       : 'bg-gradient-to-r from-indigo-600 to-cyan-600'
//                   }`}>
//                     <div className="flex justify-between items-start">
//                       <div>
//                         <div className="flex items-center space-x-3 mb-2">
//                           <h2 className="text-3xl font-bold text-white">
//                             Version {release.version}
//                           </h2>
//                           {release.tag && (
//                             <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold text-white border border-white/30">
//                               {release.tag}
//                             </span>
//                           )}
//                         </div>
//                         <div className="flex items-center space-x-2 text-white/90">
//                           <Calendar className="w-4 h-4" />
//                           <span className="text-sm">{release.date}</span>
//                         </div>
//                       </div>
                      
//                       <div className={`px-4 py-2 rounded-lg ${
//                         release.type === 'major' 
//                           ? 'bg-yellow-400 text-yellow-900' 
//                           : 'bg-blue-400 text-blue-900'
//                       } font-bold text-sm`}>
//                         {release.type === 'major' ? '🚀 Major' : '🔧 Minor'}
//                       </div>
//                     </div>

//                     {/* Highlights */}
//                     <div className="mt-4 flex flex-wrap gap-2">
//                       {release.highlights.map((highlight, i) => (
//                         <div key={i} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm text-white border border-white/30">
//                           {highlight}
//                         </div>
//                       ))}
//                     </div>
//                   </div>

//                   {/* Card Body */}
//                   <div className="p-8 space-y-8">
                    
//                     {/* New Features */}
//                     {release.features && release.features.length > 0 && (
//                       <div>
//                         <div className="flex items-center space-x-2 mb-4">
//                           <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
//                             <Sparkles className="w-5 h-5 text-white" />
//                           </div>
//                           <h3 className="text-xl font-bold text-gray-800">New Features</h3>
//                         </div>
//                         <div className="space-y-4">
//                           {release.features.map((feature, i) => (
//                             <div key={i} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 hover:shadow-md transition-all duration-300">
//                               <div className="flex items-start space-x-3">
//                                 <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
//                                 <div>
//                                   <h4 className="font-bold text-gray-800 mb-1">{feature.title}</h4>
//                                   <p className="text-gray-600 text-sm">{feature.description}</p>
//                                 </div>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     {/* Improvements */}
//                     {release.improvements && release.improvements.length > 0 && (
//                       <div>
//                         <div className="flex items-center space-x-2 mb-4">
//                           <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
//                             <Zap className="w-5 h-5 text-white" />
//                           </div>
//                           <h3 className="text-xl font-bold text-gray-800">Improvements</h3>
//                         </div>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                           {release.improvements.map((improvement, i) => (
//                             <div key={i} className="flex items-start space-x-2 bg-blue-50 rounded-lg p-3 border border-blue-200">
//                               <ArrowRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
//                               <span className="text-gray-700 text-sm">{improvement}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                     {/* Bug Fixes */}
//                     {release.bugFixes && release.bugFixes.length > 0 && (
//                       <div>
//                         <div className="flex items-center space-x-2 mb-4">
//                           <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
//                             <Bug className="w-5 h-5 text-white" />
//                           </div>
//                           <h3 className="text-xl font-bold text-gray-800">Bug Fixes</h3>
//                         </div>
//                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                           {release.bugFixes.map((fix, i) => (
//                             <div key={i} className="flex items-start space-x-2 bg-red-50 rounded-lg p-3 border border-red-200">
//                               <CheckCircle2 className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
//                               <span className="text-gray-700 text-sm">{fix}</span>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     )}

//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeInDown {
//           from { opacity: 0; transform: translateY(-20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         @keyframes slideInLeft {
//           from { opacity: 0; transform: translateX(-30px); }
//           to { opacity: 1; transform: translateX(0); }
//         }
//         @keyframes slideInRight {
//           from { opacity: 0; transform: translateX(30px); }
//           to { opacity: 1; transform: translateX(0); }
//         }
//         @keyframes slideDown {
//           from { height: 0; }
//           to { height: 100%; }
//         }
//         @keyframes slideRight {
//           0%, 100% { transform: translateX(0); }
//           50% { transform: translateX(5px); }
//         }
//         @keyframes float {
//           0%, 100% { transform: translateY(0) scale(1); }
//           50% { transform: translateY(-20px) scale(1.1); }
//         }
//         @keyframes float-delayed {
//           0%, 100% { transform: translateY(0) scale(1); }
//           50% { transform: translateY(-30px) scale(1.15); }
//         }
//         @keyframes float-slow {
//           0%, 100% { transform: translateY(0) scale(1); }
//           50% { transform: translateY(-15px) scale(1.05); }
//         }
//         @keyframes bounce-subtle {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-5px); }
//         }
//         @keyframes pulse-subtle {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.8; }
//         }
//         @keyframes ping-slow {
//           75%, 100% {
//             transform: scale(2);
//             opacity: 0;
//           }
//         }
//         @keyframes spin-slow {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//         @keyframes checkmark {
//           0% { transform: scale(0); }
//           50% { transform: scale(1.2); }
//           100% { transform: scale(1); }
//         }
//         @keyframes wiggle {
//           0%, 100% { transform: rotate(0deg); }
//           25% { transform: rotate(-5deg); }
//           75% { transform: rotate(5deg); }
//         }
//         @keyframes gradient-shift {
//           0%, 100% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//         }
        
//         .animate-fadeIn {
//           animation: fadeIn 0.6s ease-out forwards;
//         }
//         .animate-fadeInDown {
//           animation: fadeInDown 0.6s ease-out forwards;
//         }
//         .animate-fadeInUp {
//           animation: fadeInUp 0.6s ease-out forwards;
//         }
//         .animate-slideInLeft {
//           animation: slideInLeft 0.6s ease-out forwards;
//         }
//         .animate-slideInRight {
//           animation: slideInRight 0.6s ease-out forwards;
//         }
//         .animate-slideDown {
//           animation: slideDown 1s ease-out forwards;
//         }
//         .animate-slideRight {
//           animation: slideRight 1s ease-in-out infinite;
//         }
//         .animate-float {
//           animation: float 6s ease-in-out infinite;
//         }
//         .animate-float-delayed {
//           animation: float-delayed 8s ease-in-out infinite;
//         }
//         .animate-float-slow {
//           animation: float-slow 7s ease-in-out infinite;
//         }
//         .animate-bounce-subtle {
//           animation: bounce-subtle 2s ease-in-out infinite;
//         }
//         .animate-pulse-subtle {
//           animation: pulse-subtle 2s ease-in-out infinite;
//         }
//         .animate-ping-slow {
//           animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
//         }
//         .animate-spin-slow {
//           animation: spin-slow 3s linear infinite;
//         }
//         .animate-checkmark {
//           animation: checkmark 0.4s ease-out forwards;
//         }
//         .animate-wiggle {
//           animation: wiggle 1s ease-in-out infinite;
//         }
//         .animate-gradient-shift {
//           background-size: 200% 200%;
//           animation: gradient-shift 3s ease infinite;
//         }
//       `}</style>

//     </div>
//   );
// }



"use client";

import { Rocket, Timer } from 'lucide-react';

export default function ReleaseNotes() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white font-sans flex items-center justify-center">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pb-20">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-fuchsia-100 px-4 py-2 rounded-full mb-8 border border-purple-200 animate-fadeIn">
          <Timer className="w-4 h-4 text-purple-600" />
          <span className="text-sm font-semibold text-purple-700">Coming Soon</span>
        </div>
        
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold mb-8 animate-fadeIn" style={{animationDelay: '0.1s'}}>
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
            Release Notes
          </span>
        </h1>
        
        {/* Description */}
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed animate-fadeIn mb-12" style={{animationDelay: '0.2s'}}>
          Detailed changelogs and system updates will be published here shortly.
        </p>

        {/* Icon Animation */}
        <div className="animate-fadeIn" style={{animationDelay: '0.3s'}}>
           <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl rotate-6 opacity-20 animate-pulse"></div>
              <div className="relative w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl shadow-purple-500/30">
                <Rocket className="w-10 h-10 text-white" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}