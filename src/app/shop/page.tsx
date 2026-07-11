'use client';

import { useState, useEffect, useCallback, Suspense, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Input, Chip, Button,
  Select, SelectTrigger, SelectValue, SelectPopover,
  ListBox, ListBoxItem,
  Pagination, PaginationContent, PaginationItem, PaginationLink,
  PaginationPrevious, PaginationNext,
  PaginationPreviousIcon, PaginationNextIcon,
  Skeleton,
  Slider, SliderTrack, SliderFill, SliderThumb,
  Tag as HTag, TagGroup, TagRemoveButton,
} from '@heroui/react';
import { api } from '@/lib/api';
import type { Item } from '@/types';
import { Search, X, SlidersHorizontal, ChevronDown, Flower2, Eye, Sparkles } from 'lucide-react';

const OCCASIONS = [
  { id: '', label: 'All Occasions' },
  { id: 'birthday', label: 'Birthday' },
  { id: 'apology', label: 'Apology' },
  { id: 'sympathy', label: 'Sympathy' },
  { id: 'love', label: 'Love' },
  { id: 'congratulations', label: 'Congratulations' },
  { id: 'anniversary', label: 'Anniversary' },
  { id: 'thanks', label: 'Thanks' },
];

const SORT_OPTIONS = [
  { id: '', label: 'Default' },
  { id: 'price_asc', label: 'Price: Low to High' },
  { id: 'price_desc', label: 'Price: High to Low' },
  { id: 'name_asc', label: 'Name: A-Z' },
  { id: 'name_desc', label: 'Name: Z-A' },
];

const GRADIENTS = [
  'from-pink-100 to-rose-200',
  'from-purple-100 to-pink-200',
  'from-emerald-100 to-teal-200',
  'from-amber-100 to-orange-200',
  'from-sky-100 to-indigo-200',
  'from-rose-100 to-purple-200',
];

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const search = searchParams.get('search') || '';
  const occasion = searchParams.get('occasion') || '';
  const origin = searchParams.get('origin') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const sort = searchParams.get('sort') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  const [searchInput, setSearchInput] = useState(search);
  const [items, setItems] = useState<Item[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setSearchInput(search); }, [search]);

  useEffect(() => {
    const handleScroll = () => {
      const top = filterRef.current?.getBoundingClientRect().top ?? 0;
      setScrolled(top < 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const priceMin = minPrice ? parseInt(minPrice) : 0;
  const priceMax = maxPrice ? parseInt(maxPrice) : 200;
  const activeFilterCount = [search, occasion, origin, minPrice, maxPrice, sort].filter(Boolean).length;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== search) {
        const params = new URLSearchParams(searchParams.toString());
        if (searchInput) params.set('search', searchInput);
        else params.delete('search');
        params.delete('page');
        router.push(`/shop?${params.toString()}`, { scroll: false });
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput, search, searchParams, router]);

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      if (key !== 'page') params.delete('page');
      router.push(`/shop?${params.toString()}`, { scroll: false });
    },
    [searchParams, router],
  );

  const clearAll = useCallback(() => { router.push('/shop', { scroll: false }); }, [router]);

  const activeFilters: { key: string; label: string }[] = [];
  if (search) activeFilters.push({ key: 'search', label: `"${search}"` });
  if (occasion) activeFilters.push({ key: 'occasion', label: occasion.charAt(0).toUpperCase() + occasion.slice(1) });
  if (origin) activeFilters.push({ key: 'origin', label: origin.charAt(0).toUpperCase() + origin.slice(1) });
  if (minPrice || maxPrice) activeFilters.push({ key: 'price', label: `$${priceMin}–$${priceMax}` });

  useEffect(() => {
    setLoading(true);
    setError('');
    const qp: Record<string, string> = {};
    if (search) qp.search = search;
    if (occasion) qp.occasion = occasion;
    if (origin) qp.origin = origin;
    if (minPrice) qp.minPrice = minPrice;
    if (maxPrice) qp.maxPrice = maxPrice;
    if (sort) qp.sort = sort;
    qp.page = String(currentPage);

    api.items
      .getAll(qp)
      .then((res) => { setItems(res.items); setTotal(res.total); setTotalPages(res.totalPages); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [search, occasion, origin, minPrice, maxPrice, sort, currentPage]);

  /* ════════════════════════════════════════════
     RENDER
     ════════════════════════════════════════════ */
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in">
      {/* ─── Page header ─── */}
      <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-pink-600 transition-colors">Home</Link>
            <ChevronDown className="h-3 w-3 -rotate-90" />
            <span className="text-gray-600 font-medium">Shop</span>
          </nav>
          <h1 className="mt-1 text-3xl font-bold text-gray-900 tracking-tight">All Flowers</h1>
        </div>
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="mt-3 sm:mt-0 flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-pink-200 hover:text-pink-600 hover:shadow-md lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-500 text-[10px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* ─── Filter bar ─── */}
      <div
        ref={filterRef}
        className={`mb-8 rounded-2xl bg-white transition-all duration-300 ${
          scrolled
            ? 'sticky top-0 z-30 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.12)] border border-gray-100 backdrop-blur-xl'
            : 'shadow-[0_1px_4px_rgba(0,0,0,0.04)] border border-gray-100'
        }`}
      >
        <div className={`px-6 py-4 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-gray-400 uppercase">Search</label>
              <div className="relative">
                <input
                  placeholder="Search flowers..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 pr-9 text-sm text-gray-800 placeholder:text-gray-400 outline-none transition-all duration-200 focus:border-rose-300 focus:bg-white focus:ring-2 focus:ring-rose-100"
                />
                {searchInput && (
                  <button
                    onClick={() => { setSearchInput(''); updateParam('search', ''); }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center h-5 w-5 rounded-full bg-rose-50 text-rose-400 hover:bg-rose-100 transition-all"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-gray-400 uppercase">Occasion</label>
              <Select
                selectedKey={occasion}
                onSelectionChange={(key) => updateParam('occasion', key ? String(key) : '')}
              >
                <SelectTrigger className="h-10 rounded-xl border border-gray-200 bg-gray-50 text-gray-600 transition-all duration-200 data-[open]:border-rose-300 data-[open]:bg-white data-[open]:ring-2 data-[open]:ring-rose-100">
                  <SelectValue />
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </SelectTrigger>
                <SelectPopover className="rounded-xl border border-gray-100 bg-white p-1 shadow-lg">
                  <ListBox>
                    {OCCASIONS.map((o) => (
                      <ListBoxItem key={o.id} id={o.id} className="rounded-lg text-sm data-[focus=true]:bg-rose-50">{o.label}</ListBoxItem>
                    ))}
                  </ListBox>
                </SelectPopover>
              </Select>
            </div>

            {/* Origin */}
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold tracking-wide text-gray-400 uppercase">Origin</label>
              <div className="flex h-10 rounded-xl border border-gray-200 bg-gray-50 p-0.5">
                {['All', 'Local', 'Imported'].map((label) => {
                  const id = label === 'All' ? '' : label.toLowerCase();
                  return (
                    <button
                      key={id}
                      onClick={() => updateParam('origin', id)}
                      className={`flex-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                        origin === id
                          ? 'bg-white text-rose-600 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="mb-1.5 flex items-center text-[11px] font-semibold tracking-wide text-gray-400 uppercase">
                Price
                <span className="ml-auto text-xs font-medium text-rose-600 normal-case">
                  ${priceMin} — ${priceMax}
                </span>
              </label>
              <div className="flex items-center gap-2 h-10">
                <span className="text-xs text-gray-400 w-5 text-right shrink-0">$0</span>
                <Slider
                  value={[priceMin, priceMax]}
                  minValue={0}
                  maxValue={200}
                  step={5}
                  onChange={(val) => {
                    const [min, max] = val as number[];
                    updateParam('minPrice', String(min));
                    updateParam('maxPrice', String(max));
                  }}
                  className="flex-1"
                >
                  <SliderTrack className="h-1.5 rounded-full bg-gray-100 group-data-[orientation=horizontal]:h-1.5">
                    <SliderFill className="bg-rose-400 rounded-full" />
                  </SliderTrack>
                  <SliderThumb className="h-4 w-4 rounded-full border-2 border-rose-500 bg-white shadow-sm transition-all duration-150 hover:scale-110 active:scale-95" />
                  <SliderThumb className="h-4 w-4 rounded-full border-2 border-rose-500 bg-white shadow-sm transition-all duration-150 hover:scale-110 active:scale-95" />
                </Slider>
                <span className="text-xs text-gray-400 w-6 shrink-0">$200</span>
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="mb-1.5 flex items-center text-[11px] font-semibold tracking-wide text-gray-400 uppercase">
                Sort By
                <span className="ml-auto text-sm font-semibold text-gray-800">{total}</span>
              </label>
              <Select
                selectedKey={sort}
                onSelectionChange={(key) => updateParam('sort', key ? String(key) : '')}
              >
                <SelectTrigger className="h-10 rounded-xl border border-gray-200 bg-gray-50 text-gray-600 transition-all duration-200 data-[open]:border-rose-300 data-[open]:bg-white data-[open]:ring-2 data-[open]:ring-rose-100">
                  <SelectValue />
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </SelectTrigger>
                <SelectPopover className="rounded-xl border border-gray-100 bg-white p-1 shadow-lg">
                  <ListBox>
                    {SORT_OPTIONS.map((o) => (
                      <ListBoxItem key={o.id} id={o.id} className="rounded-lg text-sm data-[focus=true]:bg-rose-50">{o.label}</ListBoxItem>
                    ))}
                  </ListBox>
                </SelectPopover>
              </Select>
            </div>
          </div>

          {activeFilters.length > 0 && (
            <div className="mt-4 flex items-center gap-2 pt-4 border-t border-gray-100">
              <span className="text-[11px] font-medium text-gray-400 shrink-0">Active:</span>
              <TagGroup aria-label="Active filters" className="flex-1">
                {activeFilters.map((f) => (
                  <HTag key={f.key} className="text-xs bg-rose-50 text-rose-700 border border-rose-200 rounded-lg">
                    {f.label}
                    <TagRemoveButton
                      onClick={() => {
                        if (f.key === 'price') { updateParam('minPrice', ''); updateParam('maxPrice', ''); }
                        else updateParam(f.key, '');
                      }}
                    />
                  </HTag>
                ))}
              </TagGroup>
              <button onClick={clearAll} className="text-[11px] font-medium text-rose-600 hover:text-rose-700 shrink-0 transition-colors">
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ─── Product grid ─── */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
              <Skeleton className="h-52 w-full rounded-none" />
              <div className="p-5 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-7 w-1/3" />
                <div className="flex gap-1.5">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-400">
            <X className="h-8 w-8" />
          </div>
          <p className="text-gray-500">Something went wrong</p>
          <p className="text-sm text-red-400">{error}</p>
          <Button variant="primary" onPress={() => router.refresh()}>Try Again</Button>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-pink-100 to-rose-100">
            <Flower2 className="h-10 w-10 text-pink-300" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">No flowers found</h3>
          <p className="text-sm text-gray-500 max-w-sm text-center">Try adjusting your search or filters to find what you&apos;re looking for.</p>
          <button onClick={clearAll} className="mt-2 rounded-xl bg-pink-500 px-6 py-2.5 text-sm font-medium text-white shadow-sm shadow-pink-200 transition-all hover:bg-pink-600 hover:shadow-md">Clear all filters</button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item, idx) => (
              <Link key={item._id} href={`/shop/${item._id}`} className="group block" style={{ animationDelay: `${idx * 0.05}s` }}>
                <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${GRADIENTS[idx % GRADIENTS.length]}`}>
                    {item.images[0] ? (
                      <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110" />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Flower2 className="h-16 w-16 text-white/60 transition-all duration-500 group-hover:scale-110 group-hover:text-white/80" />
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <Chip
                        size="sm"
                        variant="soft"
                        color={item.origin === 'local' ? 'success' : 'warning'}
                        className="text-[10px] font-medium shadow-sm backdrop-blur-sm"
                      >
                        {item.origin === 'local' ? '🌱 Local' : '✈️ Imported'}
                      </Chip>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-500 group-hover:bg-black/20">
                      <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-gray-700 shadow-lg opacity-0 transition-all duration-500 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 backdrop-blur-sm">
                        <Eye className="h-3.5 w-3.5" /> Quick View
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 rounded-xl bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-sm">
                      <span className="text-sm font-bold text-pink-600">${item.price.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 group-hover:text-pink-600 transition-colors">{item.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.occasion.slice(0, 3).map((occ) => (
                        <Chip key={occ} size="sm" variant="soft" className="capitalize text-[10px]">{occ}</Chip>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* ─── Pagination ─── */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center">
              <Pagination aria-label="Page navigation">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious isDisabled={currentPage <= 1} onPress={() => updateParam('page', String(currentPage - 1))}>
                      <PaginationPreviousIcon />
                    </PaginationPrevious>
                  </PaginationItem>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <PaginationItem key={p}>
                      <PaginationLink
                        isActive={p === currentPage}
                        onPress={() => updateParam('page', String(p))}
                        className={p === currentPage ? 'bg-pink-500 text-white border-pink-500 hover:bg-pink-600' : ''}
                      >
                        {p}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext isDisabled={currentPage >= totalPages} onPress={() => updateParam('page', String(currentPage + 1))}>
                      <PaginationNextIcon />
                    </PaginationNext>
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in">
        <div className="mb-8"><Skeleton className="h-8 w-48" /></div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white overflow-hidden">
              <Skeleton className="h-52 w-full rounded-none" />
              <div className="p-5 space-y-3"><Skeleton className="h-5 w-3/4" /><Skeleton className="h-7 w-1/3" /></div>
            </div>
          ))}
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
