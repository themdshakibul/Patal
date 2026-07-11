'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  TextField,
  Input,
  TextArea,
  Chip,
  RadioGroup,
  Radio,
  Switch,
  Separator,
  Label,
  Button,
} from '@heroui/react';
import { Plus, Minus, ShoppingBag, Heart } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import type { Item } from '@/types';

const WRAP_TYPES = [
  { value: 'classic', label: 'Classic Paper', fee: 150 },
  { value: 'premium', label: 'Premium Fabric', fee: 350 },
  { value: 'jute', label: 'Jute', fee: 200 },
  { value: 'eco', label: 'Eco-friendly', fee: 250 },
] as const;

export default function BouquetBuilderPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [flowers, setFlowers] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [wrapType, setWrapType] = useState('classic');
  const [isPreOrder, setIsPreOrder] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [recipient, setRecipient] = useState({
    name: '',
    address: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.items
      .getAll({ category: 'flower' })
      .then((res) => {
        setFlowers(res.items);
        const initial: Record<string, number> = {};
        res.items.forEach((f) => {
          initial[f._id] = 0;
        });
        setQuantities(initial);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const subtotal = useMemo(
    () => flowers.reduce((sum, f) => sum + f.price * (quantities[f._id] || 0), 0),
    [flowers, quantities],
  );

  const currentWrap = WRAP_TYPES.find((w) => w.value === wrapType);
  const wrapFee = currentWrap?.fee ?? 0;
  const total = subtotal + wrapFee;

  const totalItems = useMemo(
    () => Object.values(quantities).reduce((sum, q) => sum + q, 0),
    [quantities],
  );

  const adjustQuantity = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const handleSubmit = async () => {
    if (!user) return;
    setSubmitting(true);
    try {
      const selectedItems = Object.entries(quantities)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({ item: id, quantity: qty }));

      await api.orders.create({
        items: selectedItems,
        wrapType,
        isPreOrder,
        deliveryDate: deliveryDate || undefined,
        recipient,
        orderType: 'custom',
      });
      router.push('/orders');
    } catch {
      /* handled by api */
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading flowers...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          Build Your Own Bouquet
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Handpick each stem to create a bouquet as unique as your feelings.
        </p>
      </div>

      {/* Section 1: Flower Selection */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-medium">Choose Your Flowers</h2>
          <Chip color="accent" variant="primary">
            {totalItems} selected
          </Chip>
        </div>
        {flowers.length === 0 ? (
          <p className="text-muted-foreground">
            No flowers available at the moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {flowers.map((flower) => (
              <Card key={flower._id} className="border border-border">
                <CardContent className="p-4 space-y-3">
                  <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <Heart className="size-8 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium">{flower.name}</p>
                    <p className="text-sm text-muted-foreground">
                      ${flower.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="outline"
                      onPress={() => adjustQuantity(flower._id, -1)}
                      isDisabled={(quantities[flower._id] || 0) === 0}
                    >
                      <Minus className="size-4" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {quantities[flower._id] || 0}
                    </span>
                    <Button
                      isIconOnly
                      size="sm"
                      variant="outline"
                      onPress={() => adjustQuantity(flower._id, 1)}
                    >
                      <Plus className="size-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <Separator />

      {/* Section 2: Wrap Type */}
      <section>
        <h2 className="text-2xl font-medium mb-4">Wrap Style</h2>
        <RadioGroup
          value={wrapType}
          onChange={(v) => setWrapType(v as string)}
          className="gap-4"
        >
          {WRAP_TYPES.map((wrap) => (
            <Radio key={wrap.value} value={wrap.value}>
              <div className="flex items-center gap-2">
                <span>{wrap.label}</span>
                <span className="text-sm text-muted-foreground">
                  +${wrap.fee.toFixed(2)}
                </span>
              </div>
            </Radio>
          ))}
        </RadioGroup>
      </section>

      <Separator />

      {/* Section 3: Live Price */}
      <section className="bg-muted/50 rounded-xl p-6 space-y-3">
        <h2 className="text-2xl font-medium">Order Summary</h2>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>
              Subtotal ({totalItems} stem{totalItems !== 1 ? 's' : ''})
            </span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Wrap ({currentWrap?.label})</span>
            <span>${wrapFee.toFixed(2)}</span>
          </div>
        </div>
        <Separator />
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </section>

      <Separator />

      {/* Section 4 & 5: Order Type & Delivery */}
      <section className="space-y-6">
        <h2 className="text-2xl font-medium">Delivery Options</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm">Immediate</span>
          <Switch isSelected={isPreOrder} onChange={setIsPreOrder} />
          <span className="text-sm">Pre-order</span>
        </div>
        {isPreOrder && (
          <TextField value={deliveryDate} onChange={setDeliveryDate}>
            <Label>Delivery Date</Label>
            <Input type="date" className="max-w-sm" />
          </TextField>
        )}
      </section>

      <Separator />

      {/* Section 6: Recipient Form */}
      <section className="space-y-4">
        <h2 className="text-2xl font-medium">Recipient Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            value={recipient.name}
            onChange={(v) => setRecipient((p) => ({ ...p, name: v }))}
          >
            <Label>Recipient Name</Label>
            <Input placeholder="Who is this for?" />
          </TextField>
          <TextField
            value={recipient.phone}
            onChange={(v) => setRecipient((p) => ({ ...p, phone: v }))}
          >
            <Label>Phone</Label>
            <Input placeholder="Phone number" />
          </TextField>
        </div>
        <TextField
          value={recipient.address}
          onChange={(v) => setRecipient((p) => ({ ...p, address: v }))}
        >
          <Label>Delivery Address</Label>
          <Input placeholder="Full address" />
        </TextField>
        <TextField
          value={recipient.message}
          onChange={(v) => setRecipient((p) => ({ ...p, message: v }))}
        >
          <Label>Gift Message</Label>
          <TextArea placeholder="Write a heartfelt message..." />
        </TextField>
      </section>

      <Separator />

      {/* Section 7: Place Order / Login Prompt */}
      <section className="text-center">
        {user ? (
          <Button
            variant="primary"
            size="lg"
            onPress={handleSubmit}
            isDisabled={submitting || totalItems === 0}
            className="min-w-[200px]"
          >
            <ShoppingBag className="size-5 mr-2" />
            {submitting
              ? 'Placing Order...'
              : `Place Order — $${total.toFixed(2)}`}
          </Button>
        ) : (
          <div className="space-y-3">
            <p className="text-muted-foreground">
              Please log in to place your order.
            </p>
            <Button
              variant="primary"
              size="lg"
              onPress={() => router.push('/login')}
            >
              Login to Order
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
