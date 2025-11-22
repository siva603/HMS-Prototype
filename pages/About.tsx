import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, CheckCircle } from 'lucide-react';
import Card from '../components/ui/Card';

const About: React.FC = () => {
  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 h-64 md:h-80 flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 max-w-2xl">
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white shadow-lg shadow-primary-500/30">
                <HeartPulse size={32} />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mb-4">About SmartHMS</h1>
            <p className="text-slate-300 text-lg">Revolutionizing healthcare management through technology and compassion.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                At SmartHMS, our mission is to simplify the complexities of hospital administration. We believe that by reducing administrative burdens, medical professionals can focus on what truly matters: <strong>saving lives and caring for patients.</strong>
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Founded in 2023 by a team of doctors and software engineers, we bridge the gap between clinical necessity and digital innovation.
            </p>
        </Card>

        <Card>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Why Choose Us?</h2>
            <ul className="space-y-4">
                {[
                    "End-to-end hospital workflow automation",
                    "HIPAA & GDPR compliant security standards",
                    "99.99% Uptime guarantee for critical systems",
                    "User-friendly interfaces for all age groups",
                    "24/7 Technical support and maintenance"
                ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <CheckCircle className="text-primary-500 mt-1 shrink-0" size={20} />
                        <span className="text-slate-600 dark:text-slate-300">{item}</span>
                    </li>
                ))}
            </ul>
        </Card>
      </div>

      {/* Team Section */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Leadership Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
                { name: "Dr. Sarah Jenkins", role: "Chief Medical Officer", img: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random" },
                { name: "Michael Chen", role: "Head of Engineering", img: "https://ui-avatars.com/api/?name=Michael+Chen&background=random" },
                { name: "Amara Okafor", role: "Product Director", img: "https://ui-avatars.com/api/?name=Amara+Okafor&background=random" },
                { name: "David Ross", role: "Customer Success", img: "https://ui-avatars.com/api/?name=David+Ross&background=random" }
            ].map((member, i) => (
                <Card key={i} className="text-center p-6" noPadding>
                    <div className="p-6">
                        <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-slate-100 dark:border-slate-700" />
                        <h3 className="font-bold text-slate-900 dark:text-white">{member.name}</h3>
                        <p className="text-sm text-primary-500">{member.role}</p>
                    </div>
                </Card>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default About;