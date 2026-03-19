import React from 'react';
import { motion } from 'framer-motion';
import { ContactForm } from '../components/ContactForm';
import { Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export const Contact: React.FC = () => {
  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sethzacharytinaza1217@gmail.com',
      href: 'mailto:sethzacharytinaza1217@gmail.com',
      sub: 'Average response time: 24h',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Philippines',
      href: null,
      sub: 'Available for remote opportunities',
    },
  ];

  const socials = [
    { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/sethzachary.tinaza' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/szacharyy/' },
  ];

  return (
    <div className="py-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="text-xs tracking-widest uppercase text-purple-400/70 font-medium mb-3">Let's Talk</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
          Get in Touch
        </h1>
        <p className="text-foreground/40 max-w-md leading-relaxed text-sm">
          Whether you have a question, a project idea, or just want to say hi — my inbox is always open.
        </p>
      </motion.div>

      {/* Two-column layout */}
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl bg-white/3 border border-white/8"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/15 flex items-center justify-center text-purple-400 shrink-0">
                  <item.icon size={18} />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider font-medium text-foreground/30 mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm font-medium text-foreground/70 hover:text-purple-400 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-foreground/70">{item.value}</p>
                  )}
                  <p className="text-xs text-foreground/25 mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div>
            <p className="text-[11px] uppercase tracking-wider font-medium text-foreground/30 mb-3">Socials</p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/3 border border-white/8 hover:border-purple-500/20 hover:bg-white/6 text-foreground/40 hover:text-purple-400 transition-all duration-200"
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quote */}
          <blockquote className="border-l-2 border-purple-500/30 pl-5 py-1">
            <p className="text-sm text-foreground/30 italic leading-relaxed">
              "I'm always excited to connect with new people and explore new opportunities."
            </p>
          </blockquote>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl bg-white/3 border border-white/8 p-7"
        >
          <h2 className="text-base font-bold text-foreground mb-1">Send a Message</h2>
          <p className="text-xs text-foreground/30 mb-6">I'll try my best to get back to you!</p>
          <ContactForm />
        </motion.div>
      </div>
    </div>
  );
};
