import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

const inputClass = "w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl focus:ring-1 focus:ring-purple-500/50 focus:border-purple-500/30 outline-none transition-all placeholder:text-foreground/20 text-foreground text-sm";
const labelClass = "block text-xs font-medium text-foreground/40 mb-2 uppercase tracking-wider";

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const { error } = await supabase
        .from('contacts')
        .insert({
          name: formData.name,
          email: formData.email,
          message: formData.message
        } as any);

      if (error) throw error;
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>Name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
          placeholder="Tell me about your project or just say hi..."
        />
      </div>

      <motion.button
        type="submit"
        disabled={status === 'loading' || status === 'success'}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full py-3 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200
          ${status === 'success'
            ? 'bg-green-500/20 border border-green-500/30 text-green-400'
            : status === 'error'
            ? 'bg-red-500/20 border border-red-500/30 text-red-400'
            : 'bg-gradient-to-r from-purple-700 to-rose-700 hover:from-purple-600 hover:to-rose-600 text-white shadow-lg shadow-purple-900/30 disabled:opacity-50'
          }`}
      >
        {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
        {status === 'success' && <CheckCircle size={16} />}
        {status === 'error' && <AlertCircle size={16} />}
        {status === 'idle' && <Send size={16} />}

        {status === 'loading' ? 'Sending...' :
          status === 'success' ? 'Message Sent!' :
          status === 'error' ? 'Error — Try Again' : 'Send Message'}
      </motion.button>

      {status === 'success' && (
        <p className="text-xs text-green-400/80 text-center">
          Thank you! I'll get back to you as soon as possible.
        </p>
      )}
      {status === 'error' && (
        <p className="text-xs text-red-400/80 text-center">
          Something went wrong. Please check your Supabase connection and try again.
        </p>
      )}
    </motion.form>
  );
};
