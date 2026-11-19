'use client';

import React, { useState } from 'react';
import { X, BookOpen, Download, CheckCircle2, ShieldCheck, Mail, User } from 'lucide-react';

interface GuideDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GuideDownloadModal({ isOpen, onClose }: GuideDownloadModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isDownloaded, setIsDownloaded] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setIsDownloaded(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-[#E5EAE5] shadow-elevated p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#747B76] hover:bg-[#F8F8F5] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!isDownloaded ? (
          <div>
            <div className="flex items-center gap-2.5 text-[#075638] mb-3">
              <BookOpen className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Free Clinical Guide</span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F] leading-snug mb-3">
              10 Things Every Parent Should Know About Their Child’s Dental Health
            </h3>

            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed mb-6">
              Written by our lead pediatric specialist Dr. Ananya Sharma, MDS. Learn how early habit screening, airway health, and painless sealants prevent painful cavities and complex braces later.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#06452F] mb-1">
                  Parent / Guardian Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shalini Nair"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm focus:outline-none focus:border-[#075638]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#06452F] mb-1">
                  Email Address (To Receive PDF) *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#747B76] absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="shalini@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5EAE5] text-sm focus:outline-none focus:border-[#075638]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-subtle transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Instant Free PDF Download</span>
              </button>

              <p className="text-[11px] text-[#747B76] text-center flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Zero spam. Instant direct download link sent to your inbox.
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#075638] mx-auto" />
            <h4 className="font-heading text-xl font-bold text-[#06452F]">
              Your Guide is Ready!
            </h4>
            <p className="text-xs sm:text-sm text-[#747B76] max-w-sm mx-auto">
              We have dispatched your free clinical guide to <strong>{email}</strong>. You can also view the full article in our Dental Health Journal.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href="/blog/10-things-every-parent-should-know-child-dental-health"
                className="flex-1 py-2.5 rounded-full bg-[#075638] text-white text-xs font-semibold text-center"
              >
                Read Online Now
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-full border border-[#E5EAE5] text-xs font-semibold text-[#747B76]"
              >
                Close Window
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
