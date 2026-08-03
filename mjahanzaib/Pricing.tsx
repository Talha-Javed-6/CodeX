import { Check, Zap, Crown, Rocket, Sparkles } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      icon: Zap,
      price: "$0",
      period: "forever",
      description: "Perfect for learning and experimenting",
      features: [
        "12 hours GPU runtime",
        "Basic GPU access",
        "Unlimited notebooks",
        "Community support",
        "25GB storage",
        "Public sharing"
      ],
      color: "emerald",
      gradient: "from-emerald-500 to-teal-500",
      popular: false,
      cta: "Get Started Free"
    },
    {
      name: "Pro",
      icon: Crown,
      price: "$9.99",
      period: "per month",
      description: "For professionals and power users",
      features: [
        "24 hours GPU runtime",
        "Premium GPU (T4, P100)",
        "Priority execution",
        "Advanced support",
        "100GB storage",
        "Private notebooks",
        "Background execution",
        "Team collaboration"
      ],
      color: "indigo",
      gradient: "from-indigo-600 to-blue-600",
      popular: true,
      cta: "Upgrade to Pro"
    },
    {
      name: "Enterprise",
      icon: Rocket,
      price: "Custom",
      period: "contact us",
      description: "For teams and organizations",
      features: [
        "Unlimited GPU runtime",
        "Premium GPU (V100, A100)",
        "Dedicated support",
        "Custom integrations",
        "Unlimited storage",
        "SSO & security",
        "Advanced analytics",
        "SLA guarantee"
      ],
      color: "purple",
      gradient: "from-purple-600 to-fuchsia-600",
      popular: false,
      cta: "Contact Sales"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-100 to-purple-100 px-4 py-2 rounded-full mb-4 border border-indigo-200">
            <Crown className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">Simple Pricing</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 bg-clip-text text-transparent">
              Choose Your Plan
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Start for free and upgrade as you grow. All plans include access to our 
            powerful cloud computing platform.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const isPopular = plan.popular;
            
            return (
              <div
                key={index}
                className={`relative group ${isPopular ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                {/* Popular Badge */}
                {isPopular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
                    <div className={`bg-gradient-to-r ${plan.gradient} text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center space-x-2`}>
                      <Sparkles className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}
                
                {/* Card */}
                <div className={`relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 h-full flex flex-col ${
                  isPopular 
                    ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105' 
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
                }`}>
                  
                  {/* Gradient overlay for popular */}
                  {isPopular && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-5 rounded-3xl`}></div>
                  )}
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`bg-gradient-to-br from-${plan.color}-50 to-${plan.color}-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                      <Icon className={`w-8 h-8 text-${plan.color}-600`} />
                    </div>
                    
                    {/* Plan Name */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 mb-6">
                      {plan.description}
                    </p>
                    
                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline">
                        <span className={`text-5xl font-extrabold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                          {plan.price}
                        </span>
                        {plan.period !== "contact us" && (
                          <span className="text-gray-500 ml-2">/{plan.period}</span>
                        )}
                      </div>
                      {plan.period === "contact us" && (
                        <span className="text-gray-500 text-sm">{plan.period}</span>
                      )}
                    </div>
                    
                    {/* CTA Button */}
                    <button className={`w-full mb-8 py-4 px-6 rounded-xl font-bold transition-all duration-300 ${
                      isPopular
                        ? `bg-gradient-to-r ${plan.gradient} text-white hover:shadow-2xl hover:shadow-indigo-500/40 hover:scale-105`
                        : `bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent border-2 border-gray-200 hover:border-${plan.color}-500 hover:shadow-lg hover:scale-105`
                    }`}>
                      {isPopular && <span className="relative z-10">{plan.cta}</span>}
                      {!isPopular && plan.cta}
                    </button>
                    
                    {/* Features List */}
                    <div className="space-y-4">
                      <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
                        What's included
                      </div>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <div className={`flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} flex items-center justify-center mt-0.5`}>
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            All plans include 99.9% uptime guarantee and data encryption
          </p>
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}