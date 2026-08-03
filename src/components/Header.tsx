// "use client";

// import { Sparkles, Plus } from 'lucide-react';
// import { useState, useEffect } from 'react';

// export default function Header() {
//   const [currentPath, setCurrentPath] = useState('');
//   const [isMounted, setIsMounted] = useState(false);

//   useEffect(() => {
//     // Only access window on the client side after mount
//     setCurrentPath(window.location.pathname);
//     setIsMounted(true);
//   }, []);

//   // Helper function to check active state with trailing slash handling
//   const isActive = (path: string) => {
//     if (!isMounted) return false;
//     // Normalize paths by removing trailing slashes for consistent comparison
//     const normalize = (p: string) => (p.endsWith('/') && p.length > 1 ? p.slice(0, -1) : p);
//     return normalize(currentPath) === normalize(path);
//   };

//   return (
//     <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center space-x-8">
//             <a 
//               href="/" 
//               className="flex items-center space-x-2 group"
//             >
//               <div className="text-2xl font-bold tracking-tight">
//                 <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:via-blue-600 group-hover:to-cyan-500 transition-all duration-700">
//                   CodeX
//                 </span>
//               </div>
//               <Sparkles className="w-5 h-5 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
//             </a>
            
//             {/* Navigation Links */}
//             <nav className="hidden md:flex items-center space-x-2">
              
//               {/* Home Tab */}
//               <a 
//                 href="/" 
//                 className="group relative px-5 py-2 transition-all duration-300"
//               >
//                 <span className={`relative font-semibold transition-all duration-300 ${
//                   isActive('/') 
//                     ? 'text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text' 
//                     : 'text-gray-700 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:bg-clip-text'
//                 }`}>
//                   Home
//                 </span>
//                 <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-300 ease-out shadow-lg shadow-blue-500/50 ${
//                   isActive('/') ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
//                 }`}></span>
//               </a>

//               {/* Release Notes Tab
//               <a 
//                 href="/release-notes" 
//                 className="group relative px-5 py-2 transition-all duration-300"
//               >
//                 <span className={`relative font-semibold transition-all duration-300 ${
//                   isActive('/release-notes') 
//                     ? 'text-transparent bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text'
//                     : 'text-gray-700 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-fuchsia-600 group-hover:bg-clip-text'
//                 }`}>
//                   Release Notes
//                 </span>
//                 <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full transition-all duration-300 ease-out shadow-lg shadow-purple-500/50 ${
//                   isActive('/release-notes') ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
//                 }`}></span>
//               </a> */}
              
//               {/* Resources Tab */}
//               <a 
//                 href="/resources" 
//                 className="group relative px-5 py-2 transition-all duration-300"
//               >
//                 <span className={`relative font-semibold transition-all duration-300 ${
//                   isActive('/resources') 
//                     ? 'text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text'
//                     : 'text-gray-700 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-teal-600 group-hover:bg-clip-text'
//                 }`}>
//                   Resources
//                 </span>
//                 <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full transition-all duration-300 ease-out shadow-lg shadow-emerald-500/50 ${
//                   isActive('/resources') ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
//                 }`}></span>
//               </a>
//             </nav>
//           </div>

//           {/* Right side buttons */}
//           <div className="flex items-center space-x-3">
//             {/* Session Button */}
//             <button 
//             onClick={() => window.open('http://10.0.71.10', '_blank')}
//               className="group relative px-5 py-2.5 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/40">
//               <span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
//               <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
//               <span className="absolute inset-0 border-2 border-indigo-600 rounded-lg"></span>
//               <span className="relative flex items-center space-x-2 text-indigo-600 group-hover:text-white transition-colors duration-300">
//                 <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
//                 <span className="font-bold">Session</span>
//               </span>
//               <span className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-lg blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
//             </button>
            
//             {/* Register Button */}
//             <button 
//               onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSd1pdj-L3FPn6OLVHcCMWTWUaYGE50gSqshaPozssVWF0gqPg/viewform?usp=publish-editor', '_blank')}
//               className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white font-bold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
//             >
//               <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
//               <span className="relative flex items-center space-x-2 z-10">
//                 <span>Register</span>
//                 <Sparkles className="w-4 h-4 group-hover:rotate-180 group-hover:scale-125 transition-all duration-500" />
//               </span>
//               <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <span className="absolute inset-0 bg-white/20"></span>
//                 <span className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent"></span>
//               </span>
//               <span className="absolute -inset-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-lg blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300 -z-10 group-hover:animate-pulse"></span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   ); 
// }


"use client";

import { Sparkles, Plus, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [currentPath, setCurrentPath] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Only access window on the client side after mount
    setCurrentPath(window.location.pathname);
    setIsMounted(true);
  }, []);

  // Helper function to check active state with trailing slash handling
  const isActive = (path: string) => {
    if (!isMounted) return false;
    // Normalize paths by removing trailing slashes for consistent comparison
    const normalize = (p: string) => (p.endsWith('/') && p.length > 1 ? p.slice(0, -1) : p);
    return normalize(currentPath) === normalize(path);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <a 
              href="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="text-2xl font-bold tracking-tight">
                <span className="bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:via-blue-600 group-hover:to-cyan-500 transition-all duration-700">
                  CodeX
                </span>
              </div>
              <Sparkles className="w-5 h-5 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
            </a>
            
            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-2">
              
              {/* Home Tab */}
              <a 
                href="/" 
                className="group relative px-5 py-2 transition-all duration-300"
              >
                <span className={`relative font-semibold transition-all duration-300 ${
                  isActive('/') 
                    ? 'text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text' 
                    : 'text-gray-700 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-500 group-hover:bg-clip-text'
                }`}>
                  Home
                </span>
                <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full transition-all duration-300 ease-out shadow-lg shadow-blue-500/50 ${
                  isActive('/') ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
                }`}></span>
              </a>

              {/* Resources Tab */}
              <a 
                href="/resources" 
                className="group relative px-5 py-2 transition-all duration-300"
              >
                <span className={`relative font-semibold transition-all duration-300 ${
                  isActive('/resources') 
                    ? 'text-transparent bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text'
                    : 'text-gray-700 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-teal-600 group-hover:bg-clip-text'
                }`}>
                  Resources
                </span>
                <span className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full transition-all duration-300 ease-out shadow-lg shadow-emerald-500/50 ${
                  isActive('/resources') ? 'w-3/4 opacity-100' : 'w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100'
                }`}></span>
              </a>
            </nav>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-3">
            
            {/* Get Help Button */}
            <button 
              onClick={() => window.open('https://forms.gle/3BX3RUTjuow4zwBdA', '_blank')}
              className="group relative w-36 py-2.5 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/40">
              <span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
              <span className="absolute inset-0 border-2 border-indigo-600 rounded-lg"></span>
              <span className="relative flex items-center justify-center space-x-2 text-indigo-600 group-hover:text-white transition-colors duration-300">
                <HelpCircle className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-bold">Get Help</span>
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-lg blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
            </button>

            {/* Session Button */}
            <button 
              onClick={() => window.open('http://10.0.71.10:8000', '_blank')}
              className="group relative w-36 py-2.5 font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/40">
              <span className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
              <span className="absolute inset-0 bg-white opacity-100 group-hover:opacity-0 transition-opacity duration-300"></span>
              <span className="absolute inset-0 border-2 border-indigo-600 rounded-lg"></span>
              <span className="relative flex items-center justify-center space-x-2 text-indigo-600 group-hover:text-white transition-colors duration-300">
                <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
                <span className="font-bold">Session</span>
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-indigo-400 to-cyan-400 rounded-lg blur opacity-0 group-hover:opacity-40 transition-opacity duration-300 -z-10"></span>
            </button>
            
            {/* Register Button */}
            <button 
              onClick={() => window.open('https://docs.google.com/forms/d/e/1FAIpQLSd1pdj-L3FPn6OLVHcCMWTWUaYGE50gSqshaPozssVWF0gqPg/viewform?usp=publish-editor', '_blank')}
              className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 text-white font-bold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
              <span className="relative flex items-center space-x-2 z-10">
                <span>Register</span>
                <Sparkles className="w-4 h-4 group-hover:rotate-180 group-hover:scale-125 transition-all duration-500" />
              </span>
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="absolute inset-0 bg-white/20"></span>
                <span className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent"></span>
              </span>
              <span className="absolute -inset-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 rounded-lg blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300 -z-10 group-hover:animate-pulse"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  ); 
}