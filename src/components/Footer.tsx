"use client";

import { Sparkles, Github, Twitter, Linkedin, Youtube, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com', color: 'hover:text-gray-900', bg: 'hover:bg-gray-100' },
    { icon: Twitter, href: 'https://twitter.com', color: 'hover:text-blue-500', bg: 'hover:bg-blue-50' },
    { icon: Linkedin, href: 'https://linkedin.com', color: 'hover:text-blue-600', bg: 'hover:bg-blue-50' },
    { icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-600', bg: 'hover:bg-red-50' }
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden border-t border-gray-800">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-10">
            
            {/* Brand Column */}
            <div className="space-y-5">
              <a href="/" className="flex items-center space-x-2 group w-fit">
                <div className="text-3xl font-bold">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    CodeX
                  </span>
                </div>
                <Sparkles className="w-6 h-6 text-blue-400 group-hover:rotate-12 transition-transform" />
              </a>
              <p className="text-gray-400 max-w-md leading-relaxed text-base">
                Empowering developers with state-of-the-art computing resources and real-time system analytics.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-9 h-9 rounded-lg bg-white/5 backdrop-blur-sm border border-gray-700 flex items-center justify-center text-gray-400 ${social.color} ${social.bg} transition-all duration-300 hover:scale-110 hover:border-transparent`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Stay Updated / Newsletter
            <div className="bg-white/5 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 lg:p-8">
                <div className="flex items-center space-x-3 mb-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Mail className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Stay Updated</h3>
                </div>
                <p className="text-gray-400 mb-5 text-sm">
                    Subscribe to receive updates on node availability and maintenance schedules.
                </p>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="flex-1 bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all"
                    />
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-2 group">
                        Subscribe
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div> */}
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CodeX Platform. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-gray-500">
             <a href="/" className="hover:text-white transition-colors">Home</a>
             <a href="/resources" className="hover:text-white transition-colors">Resources</a>
             {/* <a href="/release-notes" className="hover:text-white transition-colors">Release Notes</a> */}
             {/* <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 font-medium text-xs">Systems Operational</span>
            </div> */}
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient Line */}
      <div className="h-0.5 bg-gradient-to-r from-cyan-500/50 via-blue-500/50 via-purple-500/50 to-fuchsia-500/50"></div>
    </footer>
  );
}