import { Cpu, Zap, Users, Network, Package,Box , Shield, Clock } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "Free CPU & GPU Access",
      description: "Run your computationally intensive models on powerful GPUs and TPUs without any cost.",
      color: "emerald",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Network, 
      title: "Distributed Training",
      description: "Scale your machine learning models across multiple nodes and GPUs for faster training results.",
      color: "purple",
      gradient: "from-purple-600 to-fuchsia-600",
    },
    {
      icon: Box,
      title: "Run Simulations",
      description: "Execute complex 3D, physics, or data simulations with high-performance computing resources.",
      color: "cyan",
      gradient: "from-cyan-500 to-blue-500",
    },
    {
      icon: Zap,
      title: "Zero Configuration",
      description: "Start coding immediately with pre-configured environments. No setup, no installation required.",
      color: "indigo",
      gradient: "from-indigo-600 to-blue-600"
    },
    {
      icon: Users,
      title: "Real-time Collaboration",
      description: "Work together with your team in real-time. Share notebooks and collaborate seamlessly.",
      color: "purple",
      gradient: "from-purple-600 to-fuchsia-600"
    },
    // {
    //   icon: Github,
    //   title: "GitHub Integration",
    //   description: "Seamlessly integrate with GitHub. Save and load notebooks directly from your repositories.",
    //   color: "cyan",
    //   gradient: "from-cyan-500 to-blue-500"
    // },
    {
      icon: Package,
      title: "Pre-installed Libraries",
      description: "Access thousands of popular Python libraries including TensorFlow, PyTorch, and scikit-learn.",
      color: "emerald",
      gradient: "from-emerald-600 to-green-600"
    },
    // {
    //   icon: Share2,
    //   title: "Easy Sharing",
    //   description: "Share your work with a single click. Make your notebooks public or keep them private.",
    //   color: "indigo",
    //   gradient: "from-indigo-500 to-purple-500"
    // },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Your code and data are secure with enterprise-grade security and automatic backups.",
      color: "purple",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Access your notebooks anytime, anywhere. Cloud-based platform with 99.9% uptime.",
      color: "cyan",
      gradient: "from-cyan-600 to-teal-600"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; border: string; text: string; iconBg: string; shadow: string } } = {
      emerald: {
        bg: 'group-hover:bg-emerald-50',
        border: 'border-emerald-200',
        text: 'text-emerald-600',
        iconBg: 'bg-emerald-100',
        shadow: 'group-hover:shadow-emerald-500/20'
      },
      indigo: {
        bg: 'group-hover:bg-indigo-50',
        border: 'border-indigo-200',
        text: 'text-indigo-600',
        iconBg: 'bg-indigo-100',
        shadow: 'group-hover:shadow-indigo-500/20'
      },
      purple: {
        bg: 'group-hover:bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-600',
        iconBg: 'bg-purple-100',
        shadow: 'group-hover:shadow-purple-500/20'
      },
      cyan: {
        bg: 'group-hover:bg-cyan-50',
        border: 'border-cyan-200',
        text: 'text-cyan-600',
        iconBg: 'bg-cyan-100',
        shadow: 'group-hover:shadow-cyan-500/20'
      }
    };
    return colorMap[color];
  };

  return (
    <section className="py-1 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full mb-4 border border-purple-200">
            <Zap className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-700">Powerful Features</span>
          </div> */}
          
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
              Everything You Need
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Codex provides all the tools and resources you need to build, train, and deploy 
            your machine learning models without any hassle.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colors = getColorClasses(feature.color);
            
            return (
              <div
                key={index}
                className={`group relative bg-white rounded-2xl p-6 border-2 ${colors.border} transition-all duration-300 hover:scale-105 hover:shadow-xl ${colors.shadow} ${colors.bg}`}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`relative ${colors.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${colors.text}`} />
                </div>
                
                {/* Content */}
                <div className="relative">
                  <h3 className={`text-xl font-bold mb-3 ${colors.text} group-hover:text-opacity-90 transition-colors`}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative corner gradient */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-300`}></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        {/* <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6 text-lg">
            Ready to experience the power of Codex?
          </p>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/40">
            <span className="relative flex items-center space-x-2 z-10">
              <span>Get Started Free</span>
              <Zap className="w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
          </button>
        </div> */}
      </div>
    </section>
  );
}