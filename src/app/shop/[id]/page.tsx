'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Chip, Button, Skeleton, Card, CardContent } from '@heroui/react';
import { api } from '@/lib/api';
import type { Item } from '@/types';
import { ArrowLeft, ShoppingCart, Flower2, ChevronLeft, ChevronRight, Check } from 'lucide-react';

function useCart() {
  const [cart, setCart] = useState<{ itemId: string; name: string; price: number; qty: number }[]>([]);
  const addItem = (item: Item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.itemId === item._id);
      if (existing) return prev.map((c) => c.itemId === item._id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { itemId: item._id, name: item.name, price: item.price, qty: 1 }];
    });
  };
  return { cart, addItem };
}

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [item, setItem] = useState<Item | null>(null);
  const [relatedItems, setRelatedItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentImage, setCurrentImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const { addItem } = useCart();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError('');
    setCurrentImage(0);
    setAddedToCart(false);
    api.items
      .getById(id)
      .then((res) => {
        setItem(res.item);
        const occ = res.item.occasion[0];
        if (occ) {
          api.items.getAll({ occasion: occ, page: '1' }).then((r) => {
            setRelatedItems(r.items.filter((i) => i._id !== id).slice(0, 4));
          }).catch(() => {});
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = useCallback(() => {
    if (!item || item.stock === 0) return;
    addItem(item);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }, [item, addItem]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 animate-fade-in">
        <Skeleton className="mb-6 h-4 w-20" />
        <div className="grid gap-10 lg:grid-cols-2">
          <Skeleton className="h-80 rounded-xl lg:h-96" />
          <div className="space-y-4">
            <div className="flex gap-2"><Skeleton className="h-6 w-16" /><Skeleton className="h-6 w-24" /></div>
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-24 w-full" />
            <div className="flex gap-2"><Skeleton className="h-6 w-20" /><Skeleton className="h-6 w-20" /></div>
            <div className="flex gap-3"><Skeleton className="h-12 w-40" /><Skeleton className="h-12 w-40" /></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center animate-fade-in">
        <p className="mb-4 text-destructive">{error}</p>
        <Button variant="secondary" onPress={() => router.push('/shop')}>
          Back to Shop
        </Button>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center animate-fade-in">
        <p className="mb-4 text-muted-foreground">Flower not found.</p>
        <Button variant="secondary" onPress={() => router.push('/shop')}>
          Back to Shop
        </Button>
      </div>
    );
  }

  const images = item.images.length > 0 ? item.images : ([] as string[]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 animate-fade-in">
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-pink-100 via-purple-100 to-emerald-100 lg:h-96">
            {images.length > 0 && images[0] ? (
              <img
                src={images[currentImage]}
                alt={item.name}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
            ) : (
              <Flower2 className="h-20 w-20 text-pink-300" />
            )}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((p) => (p === 0 ? images.length - 1 : p - 1))}
                  className="absolute left-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setCurrentImage((p) => (p === images.length - 1 ? 0 : p + 1))}
                  className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/70 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    idx === currentImage ? 'border-pink-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center animate-fade-in-up">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Chip
              size="sm"
              variant="soft"
              color={item.origin === 'local' ? 'success' : 'warning'}
            >
              {item.origin}
            </Chip>
            <Chip
              size="sm"
              variant="soft"
              color={item.stock > 0 ? 'success' : 'danger'}
            >
              {item.stock > 0 ? `In Stock (${item.stock})` : 'Out of Stock'}
            </Chip>
          </div>

          <h1 className="text-3xl font-bold text-foreground md:text-4xl">{item.name}</h1>

          <p className="my-4 text-3xl font-bold text-pink-600">${item.price.toFixed(2)}</p>

          <p className="mb-6 leading-relaxed text-muted-foreground">{item.description}</p>

          <div className="mb-6 flex flex-wrap gap-2">
            {item.occasion.map((occ) => (
              <Chip key={occ} variant="soft" className="capitalize">
                {occ}
              </Chip>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              variant={addedToCart ? 'secondary' : 'primary'}
              size="lg"
              isDisabled={item.stock === 0 || addedToCart}
              onPress={handleAddToCart}
              className="min-w-40 transition-all"
            >
              {addedToCart ? (
                <><Check className="h-5 w-5" /> Added!</>
              ) : (
                <><ShoppingCart className="h-5 w-5" /> Add to Cart</>
              )}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onPress={() => router.push('/bouquet-builder')}
            >
              <Flower2 className="h-5 w-5" />
              Build Bouquet
            </Button>
          </div>
        </div>
      </div>

      {relatedItems.length > 0 && (
        <section className="mt-20 animate-fade-in-up">
          <h2 className="mb-6 text-2xl font-bold text-foreground">You May Also Like</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedItems.map((rel) => (
              <button key={rel._id} onClick={() => router.push(`/shop/${rel._id}`)} className="text-left">
                <Card className="group border-none transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 to-purple-100">
                    {rel.images[0] ? (
                      <img src={rel.images[0]} alt={rel.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <Flower2 className="h-10 w-10 text-pink-300" />
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold">{rel.name}</h3>
                    <p className="mt-1 font-bold text-pink-600">${rel.price.toFixed(2)}</p>
                  </CardContent>
                </Card>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
