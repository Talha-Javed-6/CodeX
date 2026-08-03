// import { BookOpen, Plus, Sparkles, Zap, Code2, Cpu } from 'lucide-react';

// export default function Hero() {
//   return (
//     <section className="relative min-h-[700px] flex items-center overflow-hidden">
//       {/* Animated Background with Gradient */}
//       <div className="absolute inset-0 z-0">
//         <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//           {/* Animated gradient orbs */}
//           <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
//           <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
          
//           {/* Grid overlay */}
//           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
          
//           {/* Dark overlay */}
//           <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>
//         </div>
//       </div>

//       {/* Floating particles effect */}
//       <div className="absolute inset-0 z-5">
//         <div className="absolute top-20 left-20 w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
//         <div className="absolute top-40 right-32 w-2 h-2 bg-blue-400 rounded-full animate-bounce delay-300"></div>
//         <div className="absolute bottom-40 left-40 w-2 h-2 bg-fuchsia-400 rounded-full animate-bounce delay-500"></div>
//         <div className="absolute top-60 right-20 w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-700"></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full flex items-center justify-center">
//         <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-12 shadow-2xl max-w-5xl border border-white/20 hover:shadow-purple-500/20 transition-all duration-500 text-center">
          
//           {/* Main Heading */}
//           <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
//             <span className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
//               Codex Platform
//             </span>
//           </h1>
          
//           {/* Subheading with gradient */}
//           <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed font-medium">
//             A hosted <span className="text-purple-600 font-bold">Jupyter Notebook</span> service that requires no setup to 
//             use and provides <span className="text-emerald-600 font-bold">free access</span> to computing resources, including{' '}
//             <span className="relative inline-block">
//               <span className="relative z-10 text-orange-600 font-bold">GPUs and TPUs</span>
//               <span className="absolute bottom-0 left-0 w-full h-3 bg-orange-200/50 -z-10"></span>
//             </span>
//             . Perfect for machine learning, data science, and education.
//           </p>

//           {/* Feature badges */}
//           <div className="flex flex-wrap gap-3 mb-10 justify-center">
//             <div className="flex items-center space-x-2 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
//               <Zap className="w-4 h-4 text-purple-600" />
//               <span className="text-sm font-semibold text-purple-700">Lightning Fast</span>
//             </div>
//             <div className="flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-200">
//               <Code2 className="w-4 h-4 text-emerald-600" />
//               <span className="text-sm font-semibold text-emerald-700">No Setup Required</span>
//             </div>
//             <div className="flex items-center space-x-2 bg-orange-50 px-4 py-2 rounded-lg border border-orange-200">
//               <Cpu className="w-4 h-4 text-orange-600" />
//               <span className="text-sm font-semibold text-orange-700">GPU Accelerated</span>
//             </div>
//           </div>

//           {/* CTA Buttons */}
//           <div className="flex flex-wrap gap-4 justify-center">
//             {/* Open Codex Button */}
//             <button className="group relative px-8 py-4 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/40">
//               <span className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
//               <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
//               <span className="absolute inset-0 border-2 border-emerald-500 rounded-xl"></span>
//               <span className="relative flex items-center space-x-2 text-emerald-600 group-hover:text-white transition-colors duration-300 text-lg">
//                 <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
//                 <span>Open Codex</span>
//               </span>
//               <span className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
//             </button>
            
//             {/* New Notebook Button */}
//             <button className="group relative px-8 py-4 font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/40">
//               <span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
//               <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
//               <span className="absolute inset-0 border-2 border-indigo-600 rounded-xl"></span>
//               <span className="relative flex items-center space-x-2 text-indigo-600 group-hover:text-white transition-colors duration-300 text-lg">
//                 <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
//                 <span>New Notebook</span>
//               </span>
//               <span className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-xl blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
//             </button>
//           </div>

//           {/* Trust indicators */}
//           <div className="mt-10 pt-8 border-t border-gray-200">
//             <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//                 <span className="font-medium">100% Free to Start</span>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-200"></div>
//                 <span className="font-medium">No Credit Card Required</span>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse delay-500"></div>
//                 <span className="font-medium">Trusted by 10M+ Developers</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom gradient fade */}
//       <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
//     </section>
//   );
// }
"use client";

import { BookOpen, Plus, Sparkles, Zap, Code2, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[650px] flex items-center overflow-hidden bg-white">
      {/* Background Image - Top Half Only */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          {/* Datacenter Image Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://media.istockphoto.com/id/1475998284/photo/interior-of-big-modern-server-room-3d-rendering-illustration.jpg?s=612x612&w=0&k=20&c=SwiGrf3JOjMdXTPfn1WEFekKq6B8WwEXIWVJkGixUck=)',
              clipPath: 'polygon(0 0, 100% 0, 100% 60%, 0 70%)'
            }}
          >
            {/* Dark overlay for better text contrast and color tint */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/70 via-purple-900/60 to-blue-900/70"></div>
            
            {/* Animated light streaks */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>
            <div className="absolute top-20 right-0 w-1 h-40 bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-pulse delay-300"></div>
            <div className="absolute bottom-40 left-20 w-60 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-pulse delay-700"></div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 py-20 w-full">
        <div className="bg-white rounded-lg p-16 shadow-md max-w-4xl">
          
          {/* Main Heading - With Gradient */}
          <h1 className="text-6xl font-normal mb-8 tracking-tight" style={{ fontFamily: 'Google Sans, Arial, sans-serif' }}>
            <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Codex Platform
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-xl text-gray-700 mb-12 leading-relaxed font-normal" style={{ fontFamily: 'Roboto, Arial, sans-serif' }}>
            CodeX is a hosted Jupyter Notebook service that requires no setup to use and provides free access to computing resources, including CPUs and GPUs. Codex is especially well suited to machine learning, data science, and education.
          </p>

          {/* CTA Buttons - With Original Colors */}
          <div className="flex flex-wrap gap-4">
            {/* New Notebook Button - Indigo Theme */}
            <button
              onClick={() => window.open('http://10.0.71.10:8000', '_blank')} 
              className="group relative px-6 py-3 font-semibold rounded overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/40">
              <span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
              <span className="absolute inset-0 border-2 border-indigo-600 rounded"></span>
              <span className="relative text-indigo-600 group-hover:text-white transition-colors duration-300" style={{ fontFamily: 'Google Sans, Arial, sans-serif' }}>
                  New Session
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom white space */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-white z-5"></div>
    </section>
  );
}