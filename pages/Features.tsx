import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Users, Database, Smartphone, Activity, Lock, Globe, Zap } from 'lucide-react';
import Card from '../components/ui/Card';

const features = [
  {
    icon: Users,
    title: "Patient Management",
    desc: "Comprehensive profiles, medical history tracking, and admission management in one secure place."
  },
  {
    icon: Clock,
    title: "Smart Scheduling",
    desc: "AI-powered appointment booking system that optimizes doctor availability and reduces wait times."
  },
  {
    icon: Database,
    title: "Electronic Health Records",
    desc: "Centralized, searchable, and secure digital records accessible instantly by authorized personnel."
  },
  {
    icon: Shield,
    title: "Role-Based Security",
    desc: "Granular access controls ensuring Admin, Doctor, and Patient data privacy compliance (HIPAA/GDPR)."
  },
  {
    icon: Activity,
    title: "Lab & Diagnostics",
    desc: "Integrated lab reporting system with instant upload and result notification capabilities."
  },
  {
    icon: Smartphone,
    title: "Patient Portal",
    desc: "Empower patients with self-service tools for appointments, reports, and direct doctor communication."
  },
  {
    icon: Lock,
    title: "Data Encryption",
    desc: "End-to-end encryption for all sensitive medical data, both in transit and at rest."
  },
  {
    icon: Globe,
    title: "Telemedicine Ready",
    desc: "Built-in support for remote consultations and virtual follow-ups."
  },
  {
    icon: Zap,
    title: "Real-time Analytics",
    desc: "Live dashboards for hospital administrators to monitor resource usage and revenue."
  }
];

const Features: React.FC = () => {
  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-8"
    >
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-4">System Features</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Explore the powerful tools that make SmartHMS the leading choice for modern healthcare facilities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="h-full hover:border-primary-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              {feature.desc}
            </p>
          </Card>
        ))}
      </div>
    </motion.div>
  );
};

export default Features;