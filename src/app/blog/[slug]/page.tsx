'use client';

import React from 'react';
import { notFound } from 'next/navigation';
import { Clock, Calendar, ArrowLeft, ArrowRight, Share2, BookOpen, ShieldCheck } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import { useBooking } from '@/components/AppShell';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { openBooking } = useBooking();
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="py-12 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back to Blog */}
      <a
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075638] hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Dental Health Journal</span>
      </a>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#075638] bg-[#E7F0E9] px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-[#747B76] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readTime}
          </span>
          <span className="text-xs text-[#747B76]">• {post.publishedDate}</span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#06452F] leading-tight">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-[#747B76] leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author Bio Bar */}
        <div className="pt-2 flex items-center gap-3 border-y border-[#E5EAE5] py-3">
          <img
            src={post.authorImage}
            alt={post.authorName}
            className="w-12 h-12 rounded-full object-cover object-top border border-[#075638]/20"
          />
          <div className="text-xs">
            <span className="font-bold text-[#06452F] block text-sm">{post.authorName}</span>
            <span className="text-[#747B76]">{post.authorRole}</span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-[#E7F0E9] shadow-subtle border border-[#E5EAE5]">
        <img
          src={post.featuredImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Body */}
      <div className="space-y-6 text-sm sm:text-base text-[#343A36] leading-relaxed max-w-3xl">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {/* Specialist Consultation Callout */}
      <div className="rounded-3xl bg-[#E7F0E9] border border-[#267653]/20 p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-heading font-bold text-base text-[#06452F]">
            Have questions about this clinical topic?
          </h4>
          <p className="text-xs text-[#343A36]">
            Schedule an unhurried consultation with {post.authorName.split(',')[0]} at Glory Speciality Dental Care.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openBooking(post.authorName)}
          className="shrink-0 px-6 py-2.5 rounded-full bg-[#075638] hover:bg-[#06452F] text-white text-xs font-semibold shadow-subtle transition-all"
        >
          Book Consultation
        </button>
      </div>

      {/* Related Articles */}
      <div className="pt-8 border-t border-[#E5EAE5] space-y-4">
        <h3 className="font-heading text-xl font-bold text-[#06452F]">
          More Articles from the Journal
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {otherPosts.map((op) => (
            <a
              key={op.slug}
              href={`/blog/${op.slug}`}
              className="p-5 rounded-2xl bg-white border border-[#E5EAE5] shadow-subtle hover:border-[#075638] transition-colors group"
            >
              <span className="text-[10px] font-bold text-[#075638] block mb-1 uppercase tracking-wider">
                {op.category}
              </span>
              <h5 className="font-heading text-sm font-bold text-[#06452F] group-hover:text-[#075638] mb-1 line-clamp-1">
                {op.title}
              </h5>
              <p className="text-xs text-[#747B76] line-clamp-2">
                {op.excerpt}
              </p>
            </a>
          ))}
        </div>
      </div>

    </article>
  );
}
