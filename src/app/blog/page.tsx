'use client';

import React, { useState } from 'react';
import Link from 'next/navigation';
import { BookOpen, Clock, Calendar, ArrowRight, Mail, CheckCircle2, User } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { blogPosts, BlogPost } from '@/data/blog';

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const categories = ['All', 'Paediatric Care', 'Endodontics', 'Orthodontics & Aligners', 'Preventive Hygiene'];

  const filteredPosts = selectedCategory === 'All'
    ? blogPosts
    : blogPosts.filter((p) => p.category === selectedCategory);

  const featuredPost = blogPosts.find((p) => p.featured) || blogPosts[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail.trim()) return;
    setIsSubscribed(true);
  };

  return (
    <div className="py-12 sm:py-16 space-y-16 max-w-site mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <SectionHeading
          badge="Dental Health Journal"
          title="The Glory Dental Health Journal"
          subtitle="Clinical insights, pediatric guidance, and evidence-based tips authored by our consultant faculty."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#075638] text-white shadow-subtle'
                  : 'bg-white text-[#343A36] border border-[#E5EAE5] hover:bg-[#E7F0E9]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article Card */}
      <div className="rounded-3xl bg-white border border-[#E5EAE5] shadow-card overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 aspect-[16/10] bg-[#E7F0E9] overflow-hidden">
            <img
              src={featuredPost.featuredImage}
              alt={featuredPost.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-3 py-1 rounded-full">
                Featured Editorial
              </span>
              <span className="text-xs text-[#747B76] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
              </span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#06452F] leading-snug">
              {featuredPost.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#747B76] leading-relaxed">
              {featuredPost.excerpt}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <img
                src={featuredPost.authorImage}
                alt={featuredPost.authorName}
                className="w-10 h-10 rounded-full object-cover object-top border border-[#075638]/20"
              />
              <div className="text-xs">
                <span className="font-bold text-[#06452F] block">{featuredPost.authorName}</span>
                <span className="text-[#747B76]">{featuredPost.authorRole}</span>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs sm:text-sm font-semibold transition-all shadow-subtle"
              >
                <span>Read Full Clinical Article</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Article Grid */}
      <div className="space-y-6">
        <h3 className="font-heading text-xl font-bold text-[#06452F]">
          Recent Specialist Articles ({filteredPosts.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div
              key={post.slug}
              className="rounded-3xl bg-white border border-[#E5EAE5] shadow-subtle overflow-hidden flex flex-col justify-between hover:shadow-card hover:border-[#075638] transition-all group"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#E7F0E9]">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#747B76]">
                    <span className="font-bold text-[#075638] bg-[#E7F0E9] px-2.5 py-0.5 rounded-full">
                      {post.category}
                    </span>
                    <span>{post.readTime}</span>
                  </div>

                  <h4 className="font-heading text-base font-bold text-[#06452F] group-hover:text-[#075638] transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h4>

                  <p className="text-xs text-[#747B76] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-[#E5EAE5] mt-2 flex items-center justify-between text-xs">
                <span className="text-[#343A36] font-medium">{post.authorName.split(',')[0]}</span>
                <a
                  href={`/blog/${post.slug}`}
                  className="font-bold text-[#075638] hover:underline flex items-center gap-1"
                >
                  Read More <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Subscription Lead Magnet */}
      <div className="rounded-3xl bg-[#06452F] text-white p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-4">
        <Mail className="w-10 h-10 text-emerald-400 mx-auto" />
        <h3 className="font-heading text-2xl font-bold text-white">
          Subscribe to the Glory Journal
        </h3>
        <p className="text-xs sm:text-sm text-[#E7F0E9]/80 max-w-lg mx-auto leading-relaxed">
          Receive monthly evidence-based oral wellness tips, pediatric habit advice, and clinic news directly in your inbox.
        </p>

        {!isSubscribed ? (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={subscriberEmail}
              onChange={(e) => setSubscriberEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-full text-xs sm:text-sm text-[#343A36] bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-white text-[#06452F] hover:bg-[#E7F0E9] text-xs sm:text-sm font-bold shadow-subtle transition-all"
            >
              Subscribe
            </button>
          </form>
        ) : (
          <div className="p-3 bg-white/10 rounded-2xl text-xs text-emerald-300 font-semibold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Thank you! You are now subscribed to the Glory Dental Health Journal.
          </div>
        )}
      </div>

    </div>
  );
}
