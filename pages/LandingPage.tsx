
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Shield, Clock, Users, CheckCircle, Star, ChevronRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <div className="font-sans text-slate-900 dark:text-white overflow-hidden bg-white dark:bg-[#0B1220]">
      
      {/* New Modern Centered Hero */}
      <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary-500 opacity-20 blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm text-sm font-medium mb-8 transition-transform hover:scale-105 cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
              <span className="text-slate-600 dark:text-slate-300">v2.0 is live: Advanced Analytics</span>
              <ChevronRight size={14} className="text-slate-400" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-heading leading-tight mb-8 text-slate-900 dark:text-white tracking-tight">
              Hospital management <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-secondary-500">reimagined.</span>
            </h1>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
              The all-in-one platform to streamline operations, enhance patient care, and manage your medical staff with intelligent automation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/login" className="px-8 py-4 bg-primary-600 text-white rounded-full font-bold text-lg shadow-lg shadow-primary-500/30 hover:bg-primary-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Get Started Free <ArrowRight size={20} />
              </Link>
              <Link to="/features" className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 rounded-full font-bold text-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                <Play size={18} fill="currentColor" className="opacity-50" /> Watch Demo
              </Link>
            </div>
          </motion.div>

          {/* Floating Dashboard Preview */}
          <motion.div 
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="relative max-w-6xl mx-auto"
          >
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700 bg-slate-900 aspect-[16/9] md:aspect-[21/9]">
                  <img 
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2200&q=80" 
                      alt="App Interface" 
                      className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0B1220] via-transparent to-transparent h-full w-full"></div>
              </div>

              {/* Floating Badge */}
               <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white dark:bg-slate-800 px-6 py-3 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 whitespace-nowrap">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 bg-slate-200">
                             <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} className="w-full h-full rounded-full" alt="" />
                        </div>
                    ))}
                  </div>
                  <div className="text-left">
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Trusted by</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">500+ Clinics</p>
                  </div>
              </div>
          </motion.div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-[#0B1220]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-slate-900 dark:text-white">Why Choose SmartHMS?</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Designed with input from medical professionals to ensure your workflow is seamless and efficient.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Activity,
                title: "Real-time Monitoring",
                desc: "Track patient vitals and hospital resources in real-time with our advanced dashboard."
              },
              {
                icon: Shield,
                title: "Secure Data",
                desc: "Enterprise-grade encryption ensures all patient records and hospital data remain confidential."
              },
              {
                icon: Clock,
                title: "Efficient Scheduling",
                desc: "AI-powered booking system reduces wait times and optimizes doctor availability."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                {...fadeIn}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-slate-50 dark:bg-[#1E293B] border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                    { label: "Doctors", value: "500+" },
                    { label: "Patients Served", value: "100k+" },
                    { label: "Hospitals", value: "50+" },
                    { label: "Uptime", value: "99.9%" },
                ].map((stat, i) => (
                    <div key={i}>
                        <div className="text-4xl md:text-5xl font-bold text-primary-400 mb-2">{stat.value}</div>
                        <div className="text-slate-400 font-medium">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 dark:bg-[#0F1724]">
          <div className="container mx-auto px-6">
             <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 dark:text-white">What Medical Pros Say</h2>
             <div className="grid md:grid-cols-3 gap-8">
                 {[1,2,3].map((i) => (
                     <div key={i} className="bg-white dark:bg-[#1E293B] p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 relative">
                         <div className="absolute -top-4 left-8 w-10 h-10 bg-primary-500 flex items-center justify-center rounded-full text-white">
                            <span className="text-2xl font-serif">"</span>
                         </div>
                         <div className="flex gap-1 text-amber-400 mb-6 mt-2">
                             <Star fill="currentColor" size={16} />
                             <Star fill="currentColor" size={16} />
                             <Star fill="currentColor" size={16} />
                             <Star fill="currentColor" size={16} />
                             <Star fill="currentColor" size={16} />
                         </div>
                         <p className="text-slate-600 dark:text-slate-300 mb-8 italic text-lg leading-relaxed">"This platform completely transformed how we manage patient records. The efficiency gains were immediate and the team loves using it."</p>
                         <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                             <img src={`https://ui-avatars.com/api/?name=Doctor+${i}&background=random`} className="w-12 h-12 rounded-full" alt="" />
                             <div>
                                 <p className="font-bold text-slate-900 dark:text-white">Dr. Sarah Smith</p>
                                 <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Cardiologist</p>
                             </div>
                         </div>
                     </div>
                 ))}
             </div>
          </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
            <div className="bg-gradient-to-br from-primary-600 to-secondary-600 rounded-[2.5rem] p-12 md:p-20 text-center text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10"></div>
                
                <div className="relative z-10 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Ready to modernize your hospital workflow?</h2>
                    <p className="text-primary-100 mb-10 text-lg md:text-xl">Join thousands of healthcare professionals who trust SmartHMS for their daily operations.</p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/register" className="px-10 py-4 bg-white text-primary-600 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg">
                            Get Started Free
                        </Link>
                        <Link to="/contact" className="px-10 py-4 bg-primary-700/50 backdrop-blur-sm text-white border border-white/20 rounded-full font-bold text-lg hover:bg-primary-700 transition-colors">
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
