import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Card from '../components/ui/Card';
import { toast } from 'react-hot-toast';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you shortly.");
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <motion.div 
      {...({ initial: { opacity: 0 }, animate: { opacity: 1 } } as any)}
      className="space-y-8"
    >
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-heading font-bold text-slate-900 dark:text-white mb-4">Contact Support</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Need assistance? Our dedicated support team is here to help you 24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
            <Card className="bg-gradient-to-br from-primary-500 to-secondary-600 text-white border-none">
                <h3 className="text-xl font-bold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <Phone size={24} />
                        </div>
                        <div>
                            <p className="text-primary-100 text-sm mb-1">Call Us</p>
                            <p className="font-bold text-lg">+1 (555) 123-4567</p>
                            <p className="text-sm opacity-80">Mon-Fri from 8am to 5pm</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <Mail size={24} />
                        </div>
                        <div>
                            <p className="text-primary-100 text-sm mb-1">Email Us</p>
                            <p className="font-bold text-lg">support@smarthms.com</p>
                            <p className="text-sm opacity-80">Online support 24/7</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <p className="text-primary-100 text-sm mb-1">Visit Us</p>
                            <p className="font-bold text-lg">123 Innovation Dr</p>
                            <p className="text-sm opacity-80">Tech City, TC 90210</p>
                        </div>
                    </div>
                </div>
            </Card>

            <Card>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">FAQ</h3>
                <div className="space-y-4">
                    <details className="group">
                        <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900 dark:text-white">
                            <span>How do I reset my password?</span>
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <p className="group-open:animate-fadeIn mt-3 text-slate-500 dark:text-slate-400">
                            Go to Settings &gt; Security &gt; Password, or use the Forgot Password link on the login page.
                        </p>
                    </details>
                     <details className="group">
                        <summary className="flex cursor-pointer items-center justify-between font-medium text-slate-900 dark:text-white">
                            <span>Is my data secure?</span>
                            <span className="transition group-open:rotate-180">
                                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                            </span>
                        </summary>
                        <p className="group-open:animate-fadeIn mt-3 text-slate-500 dark:text-slate-400">
                            Yes, we use enterprise-grade encryption for all patient data following HIPAA guidelines.
                        </p>
                    </details>
                </div>
            </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
            <Card>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Your Name</label>
                            <input 
                                type="text" 
                                required
                                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary-500 transition-colors dark:text-white"
                                placeholder="John Doe"
                                value={form.name}
                                onChange={e => setForm({...form, name: e.target.value})}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                            <input 
                                type="email" 
                                required
                                className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary-500 transition-colors dark:text-white"
                                placeholder="john@example.com"
                                value={form.email}
                                onChange={e => setForm({...form, email: e.target.value})}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                         <input 
                            type="text" 
                            required
                            className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary-500 transition-colors dark:text-white"
                            placeholder="How can we help?"
                            value={form.subject}
                            onChange={e => setForm({...form, subject: e.target.value})}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                        <textarea 
                            rows={5}
                            required
                            className="w-full p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-primary-500 transition-colors resize-none dark:text-white"
                            placeholder="Tell us more about your inquiry..."
                            value={form.message}
                            onChange={e => setForm({...form, message: e.target.value})}
                        />
                    </div>

                    <button type="submit" className="px-8 py-3 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-600 transition-colors flex items-center gap-2 shadow-lg shadow-primary-500/20">
                        <Send size={18} /> Send Message
                    </button>
                </form>
            </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;