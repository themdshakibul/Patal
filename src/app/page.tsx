'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { Skeleton, Button, Chip } from '@heroui/react';
import {
  Heart, Truck, Leaf, Sparkles, BookOpen, Flower2, Star,
  ArrowRight, ChevronRight, Shield, Clock, ShoppingBag, Gem
} from 'lucide-react';
import { api } from '@/lib/api';
import type { Item, Occasion } from '@/types';

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}>
      {children}
    </div>
  );
}

const occasions: { label: string; value: Occasion; icon: string }[] = [
  { label: 'Birthday', value: 'birthday', icon: '🎂' },
  { label: 'Love', value: 'love', icon: '❤️' },
  { label: 'Anniversary', value: 'anniversary', icon: '💍' },
  { label: 'Apology', value: 'apology', icon: '🙏' },
  { label: 'Sympathy', value: 'sympathy', icon: '🕊️' },
  { label: 'Thanks', value: 'thanks', icon: '🙌' },
];

const features = [
  { icon: Gem, title: 'Handcrafted Quality', desc: 'Expert florists design each arrangement with premium blooms.' },
  { icon: Clock, title: 'Same-Day Delivery', desc: 'Order by 2 PM for delivery today, fresh from our studio.' },
  { icon: Leaf, title: 'Eco-Conscious', desc: 'Sustainable sourcing, biodegradable wraps, minimal waste.' },
  { icon: Shield, title: '100% Happiness', desc: 'Not perfect? We fix it or refund — no questions asked.' },
];

const testimonials = [
  { name: 'Sarah J.', role: 'Verified Customer', text: 'The custom bouquet I ordered for my mom\'s birthday brought her to tears. The quality and thoughtfulness is unmatched.', rating: 5 },
  { name: 'Rafiq H.', role: 'Verified Customer', text: 'Same-day delivery saved me when I forgot my anniversary. The flowers were absolutely gorgeous.', rating: 5 },
  { name: 'Nusrat K.', role: 'Verified Customer', text: 'I\'ve been using Petal & Note for every occasion. Their flower guide helped me choose the perfect arrangement every time.', rating: 5 },
];

export default function HomePage() {
  const [featuredItems, setFeaturedItems] = useState<Item[]>([]);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    api.items.getAll({ sort: 'name_asc', page: '1' })
      .then((res) => setFeaturedItems(res.items.slice(0, 6)))
      .catch(() => {})
      .finally(() => setFeaturedLoading(false));
  }, []);

  const nextTestimonial = useCallback(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), []);
  const prevTestimonial = useCallback(() => setActiveTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length), []);

  useEffect(() => {
    const t = setInterval(nextTestimonial, 5000);
    return () => clearInterval(t);
  }, [nextTestimonial]);

  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-emerald-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,94,0.08)_0%,transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.06)_0%,transparent_50%)]" />

        {/* Animated mesh shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 h-[600px] w-[600px] rounded-full border-[40px] border-pink-100/30 animate-[spin_40s_linear_infinite]" />
          <div className="absolute -bottom-1/4 -left-1/4 h-[500px] w-[500px] rounded-full border-[30px] border-emerald-100/20 animate-[spin_30s_linear_infinite_reverse]" />
          <div className="absolute top-1/3 left-1/2 h-[300px] w-[300px] rounded-full bg-gradient-to-br from-pink-200/10 to-purple-200/10 blur-[80px] animate-pulse" style={{ animationDuration: '8s' }} />
        </div>

        {/* Floating flowers */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {['🌸', '🌺', '🌷', '🌻', '🌹', '💐'].map((emoji, i) => (
            <span
              key={i}
              className="absolute text-3xl opacity-[0.08]"
              style={{
                left: `${12 + i * 14}%`,
                top: `${15 + (i % 3) * 25}%`,
                animation: `bounce ${4 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.7}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 w-full">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: text */}
            <div className="max-w-xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-200/50 bg-white/70 px-4 py-1.5 text-xs font-medium text-pink-600 shadow-sm backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" /> #1 Flower Gifting Platform
              </div>
              <h1 className="text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl">
                <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-emerald-600 bg-clip-text text-transparent">
                  Busy or not,
                </span>
                <br />
                <span className="text-gray-900">love is never</span>
                <br />
                <span className="text-gray-900">too busy.</span>
              </h1>
              <p className="mt-6 text-lg text-gray-500 leading-relaxed max-w-lg">
                Send flowers that speak your heart. Craft custom bouquets, choose instant gifts, or schedule a surprise delivery — because the people you love deserve to know it.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link href="/shop">
                  <Button className="h-13 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 text-base font-medium text-white shadow-lg shadow-pink-200/50 transition-all duration-300 hover:shadow-xl hover:shadow-pink-300/50 hover:scale-[1.02] active:scale-[0.98]" style={{ border: 'none' }}>
                    Browse Flowers <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/bouquet-builder">
                  <Button size="lg" variant="outline" className="h-13 rounded-xl border-2 border-gray-200 bg-white/60 px-8 text-base font-medium text-gray-700 backdrop-blur-sm transition-all duration-300 hover:border-pink-300 hover:bg-white hover:shadow-md">
                    <ShoppingBag className="mr-2 h-4 w-4" /> Build Your Bouquet
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-8">
                {[
                  { label: 'Unique Flowers', value: '50+' },
                  { label: 'Gifts Delivered', value: '10k+' },
                  { label: 'Rating', value: '4.9★' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-bold text-gray-900 md:text-3xl">{s.value}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: visual */}
            <div className="relative hidden lg:flex h-[600px] items-center justify-center">
              <div className="absolute h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-200/30 via-rose-200/20 to-emerald-200/30 animate-pulse blur-[60px]" style={{ animationDuration: '6s' }} />
              <div className="relative grid grid-cols-2 gap-4">
                {['bg-pink-200', 'bg-rose-200', 'bg-emerald-200', 'bg-purple-200'].map((c, i) => (
                  <div key={i} className={`h-44 w-44 rounded-3xl ${c} shadow-lg shadow-${c}/30 transition-all duration-500 hover:scale-105 hover:shadow-xl`}>
                    <div className="flex h-full items-center justify-center text-6xl opacity-30">
                      {['🌸', '🌺', '🌷', '🌻'][i]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full bg-pink-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-pink-600 uppercase">
                Simple Process
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">How It Works</h2>
              <p className="mt-3 text-gray-500 max-w-md mx-auto">Three simple steps to send love through flowers.</p>
            </div>
            <div className="relative grid gap-8 md:grid-cols-3">
              {[
                { step: '01', icon: '🌸', title: 'Choose Your Blooms', desc: 'Browse our curated collection or build your own bouquet from scratch.' },
                { step: '02', icon: '💌', title: 'Add a Personal Note', desc: 'Write a heartfelt message and pick the perfect delivery date.' },
                { step: '03', icon: '🚚', title: 'We Deliver With Care', desc: 'Fresh flowers, beautifully wrapped, delivered to their doorstep.' },
              ].map((item, i) => (
                <div key={item.step} className="relative text-center group">
                  {i < 2 && <div className="hidden md:block absolute top-12 left-[60%] w-[80%] border-t-2 border-dashed border-pink-200" />}
                  <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-50 to-rose-50 text-4xl shadow-sm ring-1 ring-pink-100 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-pink-200/40 group-hover:scale-105">
                    {item.icon}
                  </div>
                  <p className="text-sm font-bold tracking-widest text-pink-500 uppercase">{item.step}</p>
                  <h3 className="mt-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500 max-w-xs mx-auto">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ BROWSE BY OCCASION ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-gradient-to-br from-rose-50/50 via-white to-emerald-50/50">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full bg-purple-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-purple-600 uppercase">
                Find by Occasion
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">Browse by Occasion</h2>
              <p className="mt-3 text-gray-500 max-w-md mx-auto">Every occasion deserves the perfect arrangement.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {occasions.map((occ) => (
                <Link
                  key={occ.value}
                  href={`/shop?occasion=${occ.value}`}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-gray-100 bg-white/70 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg hover:shadow-pink-100/30"
                >
                  <span className="text-3xl transition-transform duration-500 group-hover:scale-125">{occ.icon}</span>
                  <span className="text-sm font-medium text-gray-700 capitalize group-hover:text-pink-600 transition-colors">{occ.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ FEATURED BLOOMS ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-white">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 flex items-end justify-between">
              <div>
                <span className="inline-block rounded-full bg-pink-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-pink-600 uppercase">
                  Featured Collection
                </span>
                <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">Our Blooms</h2>
              </div>
              <Link href="/shop" className="hidden sm:flex items-center gap-1 text-sm font-medium text-pink-600 hover:text-pink-700 transition-colors">
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            {featuredLoading ? (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden">
                    <Skeleton className="h-64 w-full" />
                    <div className="p-5 space-y-3">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredItems.map((item, i) => (
                  <Link key={item._id} href={`/shop/${item._id}`} className="group block">
                    <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl">
                      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-200">
                        {item.images[0] ? (
                          <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110" />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Flower2 className="h-20 w-20 text-pink-300 transition-all duration-500 group-hover:scale-110 group-hover:text-pink-400" />
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        {item.origin === 'imported' && (
                          <span className="absolute top-3 right-3 rounded-full bg-amber-100/90 px-2.5 py-0.5 text-[10px] font-medium text-amber-700 backdrop-blur-sm">
                            Imported
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-base font-semibold text-gray-900 group-hover:text-pink-600 transition-colors">{item.name}</h3>
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {item.occasion.slice(0, 2).map((occ) => (
                                <Chip key={occ} size="sm" variant="soft" className="capitalize text-[10px]">{occ}</Chip>
                              ))}
                            </div>
                          </div>
                          <span className="text-lg font-bold text-pink-600">${item.price.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-12 text-center sm:hidden">
              <Link href="/shop">
                <Button variant="primary" className="rounded-xl px-8">View All Flowers</Button>
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ FEATURES / WHY US ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-gradient-to-br from-pink-50/30 via-white to-emerald-50/30">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-600 uppercase">
                Why Choose Us
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">Crafted With Care</h2>
              <p className="mt-3 text-gray-500 max-w-md mx-auto">Every detail matters when it comes to showing you care.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={f.title} className="group rounded-2xl border border-gray-100 bg-white/80 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-pink-100 hover:shadow-lg hover:shadow-pink-100/20">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-rose-100 text-pink-600 transition-all duration-500 group-hover:from-pink-500 group-hover:to-rose-500 group-hover:text-white group-hover:shadow-lg group-hover:shadow-pink-200/40">
                      <Icon className="h-6 w-6 transition-transform duration-500 group-hover:scale-110" />
                    </div>
                    <h3 className="mb-2 font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-gray-500">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-white">
          <div className="mx-auto max-w-4xl">
            <div className="mb-14 text-center">
              <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-semibold tracking-wide text-amber-600 uppercase">
                Testimonials
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">What Our Customers Say</h2>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-gradient-to-br from-pink-50/50 via-white to-amber-50/50 p-8 md:p-12 shadow-sm">
              <div className="flex justify-center mb-4">
                {Array.from({ length: testimonials[activeTestimonial].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-center text-lg md:text-xl font-medium text-gray-700 leading-relaxed italic">
                &ldquo;{testimonials[activeTestimonial].text}&rdquo;
              </blockquote>
              <div className="mt-6 text-center">
                <p className="font-semibold text-gray-900">{testimonials[activeTestimonial].name}</p>
                <p className="text-sm text-gray-400">{testimonials[activeTestimonial].role}</p>
              </div>

              <div className="mt-8 flex items-center justify-center gap-3">
                <button onClick={prevTestimonial} className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all hover:border-pink-200 hover:text-pink-600 hover:shadow-md">
                  <ChevronRight className="h-4 w-4 rotate-180" />
                </button>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`h-2 rounded-full transition-all duration-500 ${i === activeTestimonial ? 'w-8 bg-pink-500' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
                  />
                ))}
                <button onClick={nextTestimonial} className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-all hover:border-pink-200 hover:text-pink-600 hover:shadow-md">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ FLOWER GUIDE ═══════ */}
      <AnimatedSection>
        <section className="relative px-6 py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.15)_0%,transparent_60%)]" />
          <div className="absolute top-1/2 left-1/4 h-64 w-64 rounded-full bg-emerald-400/10 blur-[100px] animate-pulse" style={{ animationDuration: '8s' }} />

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-sm">
              <BookOpen className="h-3.5 w-3.5" /> Learn the Language of Flowers
            </div>
            <h2 className="text-3xl font-bold text-white md:text-5xl">Flower Guide</h2>
            <p className="mx-auto mt-4 max-w-xl text-emerald-100/70 leading-relaxed">
              Not sure which flower speaks your heart? Explore the meaning and symbolism behind every bloom — from classic roses to exotic orchids.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link href="/flower-guide">
                <Button className="h-13 rounded-xl bg-white px-8 text-base font-medium text-emerald-700 shadow-lg transition-all duration-300 hover:bg-emerald-50 hover:shadow-xl hover:scale-[1.02]" style={{ border: 'none' }}>
                  <BookOpen className="mr-2 h-4 w-4" /> Explore the Guide
                </Button>
              </Link>
              <Link href="/bouquet-builder">
                <Button size="lg" variant="outline" className="h-13 rounded-xl border-2 border-white/20 bg-white/10 px-8 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/40">
                  Build a Bouquet <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ CTA ═══════ */}
      <AnimatedSection>
        <section className="px-6 py-24 bg-white">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 p-10 md:p-16 text-center text-white shadow-2xl shadow-pink-200/40 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.1)_0%,transparent_50%)]" />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold md:text-5xl">Ready to make someone&rsquo;s day?</h2>
              <p className="mx-auto mt-4 max-w-lg text-pink-100/80 leading-relaxed">
                Every bouquet tells a story. Start yours today and let your loved ones feel how much you care.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link href="/shop">
                  <Button className="h-13 rounded-xl bg-white px-10 text-base font-medium text-pink-600 shadow-lg transition-all duration-300 hover:bg-pink-50 hover:shadow-xl hover:scale-[1.02]" style={{ border: 'none' }}>
                    <ShoppingBag className="mr-2 h-4 w-4" /> Shop Now
                  </Button>
                </Link>
                <Link href="/bouquet-builder">
                  <Button size="lg" variant="outline" className="h-13 rounded-xl border-2 border-white/30 bg-white/10 px-10 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:border-white/50">
                    Build Custom Bouquet <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ═══════ FOOTER NOTE ═══════ */}
      <footer className="border-t border-gray-100 bg-white px-6 py-8">
        <div className="mx-auto max-w-6xl flex flex-col items-center gap-2 text-center text-sm text-gray-400">
          <div className="flex items-center gap-2 text-pink-500">
            <Heart className="h-4 w-4 fill-current" />
            <span className="font-medium text-gray-700">Petal & Note</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Petal & Note. Crafted with care.</p>
        </div>
      </footer>
    </>
  );
}
