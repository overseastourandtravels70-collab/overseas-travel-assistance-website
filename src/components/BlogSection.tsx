import React, { useEffect, useRef, useState } from 'react';
import { BlogPost } from '../types.ts';
import { blogPosts } from '../data/blog.ts';
import { MediaFrame } from './MediaFrame.tsx';
import { Reveal } from './Reveal.tsx';
import { ArrowUpRight, BookOpen, Check, X } from 'lucide-react';

interface BlogSectionProps {
  onOpenInquiry: (subject?: string) => void;
}

type BlogCategory =
  | 'All Articles'
  | 'Altitude Medicine'
  | 'Kailash & Pilgrimage'
  | 'Trekking Guides'
  | 'Nepal Travel Tips';

const CATEGORIES: BlogCategory[] = [
  'All Articles',
  'Altitude Medicine',
  'Kailash & Pilgrimage',
  'Trekking Guides',
  'Nepal Travel Tips',
];

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All Articles');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredPosts =
    selectedCategory === 'All Articles'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const featuredPost =
    filteredPosts.find((p) => p.featured) || filteredPosts[0] || null;
  const secondaryPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : [];

  useEffect(() => {
    if (!activePost) return;

    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePost(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [activePost]);

  return (
    <section
      id="blog"
      aria-labelledby="blog-section-heading"
      className="py-20 sm:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700 mb-2">
                14. Himalayan Field Journal
              </div>
              <h2
                id="blog-section-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight"
              >
                Expedition Guides &amp; Medical Briefs
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Evidence-based altitude advisories, Kailash Mansarovar route comparisons, pure Jain kitchen protocols, and official Indo-Nepal travel documentation guides.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Controls */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-slate-200"
          role="group"
          aria-label="Filter journal articles by topic"
        >
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-950 text-white'
                      : 'bg-[#F8FAFC] hover:bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/guides"
              className="text-xs font-bold text-rose-700 hover:text-slate-950 underline underline-offset-4 transition-colors"
            >
              Browse All Field Guides
            </a>
            <span className="text-xs font-semibold text-slate-600 tabular-nums">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} published
            </span>
          </div>
        </div>

        {/* Featured Editorial Lead */}
        {featuredPost && (
          <Reveal>
            <article className="mb-10 rounded-2xl bg-[#F8FAFC] border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch group">
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full overflow-hidden">
                <MediaFrame
                  src={featuredPost.image}
                  alt={`${featuredPost.title} — ${featuredPost.category} expedition visual`}
                  width={840}
                  height={560}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-600">
                    <span className="text-rose-700 font-bold uppercase tracking-[0.12em]">
                      {featuredPost.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{featuredPost.readTime}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-display leading-snug">
                    <button
                      type="button"
                      onClick={() => setActivePost(featuredPost)}
                      className="text-left hover:text-rose-700 transition-colors cursor-pointer"
                    >
                      {featuredPost.title}
                    </button>
                  </h3>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {featuredPost.keyTakeaways.slice(0, 4).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs">
                    <span className="font-bold text-slate-950 block">{featuredPost.author}</span>
                    <span className="text-slate-600">{featuredPost.authorRole}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`/guides/${featuredPost.slug}`}
                      className="text-xs font-bold text-slate-700 hover:text-rose-700 underline underline-offset-4 transition-colors"
                    >
                      Guide Page
                    </a>
                    <button
                      type="button"
                      onClick={() => setActivePost(featuredPost)}
                      className="py-2.5 px-5 rounded-lg bg-slate-950 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Read Full Guide</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Editorial Articles Grid */}
        {secondaryPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {secondaryPosts.map((post, idx) => (
              <Reveal key={post.id} delay={(idx % 3) * 0.05}>
                <article className="h-full rounded-2xl bg-white border border-slate-200 hover:border-slate-400 transition-colors duration-200 overflow-hidden flex flex-col justify-between group">
                  <div>
                    <div className="relative h-48 overflow-hidden">
                      <MediaFrame
                        src={post.image}
                        alt={`${post.title} — ${post.category} Nepal expedition guide`}
                        width={800}
                        height={533}
                        className="w-full h-full"
                        imgClassName="group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-semibold text-slate-600">
                        <span className="text-rose-700 font-bold uppercase tracking-[0.12em]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-950 font-display leading-snug">
                        <button
                          type="button"
                          onClick={() => setActivePost(post)}
                          className="text-left hover:text-rose-700 transition-colors cursor-pointer"
                        >
                          {post.title}
                        </button>
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-[11px] min-w-0">
                      <span className="font-bold text-slate-900 block truncate">{post.author}</span>
                      <span className="text-slate-600 block truncate">{post.publishedAt}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`/guides/${post.slug}`}
                        aria-label={`Open full guide page: ${post.title}`}
                        className="text-[11px] font-semibold text-slate-600 hover:text-rose-700 underline underline-offset-4"
                      >
                        Page
                      </a>
                      <button
                        type="button"
                        onClick={() => setActivePost(post)}
                        className="py-2 px-3.5 rounded-lg bg-[#F8FAFC] hover:bg-slate-950 text-slate-900 hover:text-white border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        aria-label={`Read article: ${post.title}`}
                      >
                        <span>Read</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Long-Form Article Reader Dialog */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-article-modal-title"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
        >
          <article className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-slate-900">
            <div className="relative h-52 sm:h-64 shrink-0 overflow-hidden">
              <MediaFrame
                src={activePost.image}
                alt={activePost.title}
                width={840}
                height={520}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 min-w-[44px] min-h-[44px] rounded-lg bg-slate-950/90 hover:bg-rose-700 text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close article reader"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-8 text-white">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300 mb-2">
                  <span>{activePost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200">{activePost.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-200">{activePost.readTime}</span>
                </div>
                <h2
                  id="blog-article-modal-title"
                  className="text-xl sm:text-3xl font-extrabold font-display leading-tight text-white"
                >
                  {activePost.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 text-xs text-slate-600">
                <span>
                  Written by <strong className="text-slate-950">{activePost.author}</strong> —{' '}
                  {activePost.authorRole}
                </span>
              </div>

              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-slate-900">
                  Key Field Takeaways
                </h3>
                <ul className="space-y-2">
                  {activePost.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activePost.sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 font-display">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-slate-700 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-rose-700 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <div className="px-6 sm:px-8 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-600">
                Need personalized medical or route advice for this topic?
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => {
                    const subj = activePost.relatedInquirySubject;
                    setActivePost(null);
                    onOpenInquiry(subj);
                  }}
                  className="flex-1 sm:flex-initial py-2.5 px-5 rounded-lg bg-slate-950 hover:bg-rose-700 text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Consult Operations Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="py-2.5 px-4 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
