'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  Button,
  TextField,
  Input,
  TextArea,
  Label,
  Chip,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Separator,
} from '@heroui/react';
import { useOverlayState } from '@heroui/react';
import { Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/api';
import type { Occasion } from '@/types';

const OCCASIONS: { value: Occasion | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'birthday', label: 'Birthday' },
  { value: 'apology', label: 'Apology' },
  { value: 'sympathy', label: 'Sympathy' },
  { value: 'love', label: 'Love' },
  { value: 'congratulations', label: 'Congratulations' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'thanks', label: 'Thanks' },
];

const TEMPLATES: {
  id: string;
  name: string;
  description: string;
  price: number;
  occasions: Occasion[];
}[] = [
  {
    id: '1',
    name: 'Sunrise Serenity',
    description:
      'A bright mix of sunflowers and white daisies — a perfect way to celebrate a new beginning.',
    price: 39.99,
    occasions: ['birthday', 'congratulations'],
  },
  {
    id: '2',
    name: 'Crimson Confession',
    description:
      'Deep red roses arranged with subtle greenery. Let the heart speak without words.',
    price: 49.99,
    occasions: ['love', 'anniversary'],
  },
  {
    id: '3',
    name: 'Gentle Grace',
    description:
      'Soft pink peonies and lavender for quiet strength and sympathy.',
    price: 44.99,
    occasions: ['sympathy', 'apology'],
  },
  {
    id: '4',
    name: 'Golden Gratitude',
    description:
      'Yellow tulips and orange lilies woven together to say thank you in the warmest way.',
    price: 34.99,
    occasions: ['thanks', 'birthday'],
  },
  {
    id: '5',
    name: 'Blushing Love',
    description:
      'Pink roses, baby breath, and eucalyptus — a gentle whisper of affection.',
    price: 42.99,
    occasions: ['love', 'anniversary'],
  },
  {
    id: '6',
    name: 'Pure Heart',
    description:
      'White lilies, orchids, and silver brunia — elegance that comforts.',
    price: 54.99,
    occasions: ['sympathy', 'apology'],
  },
  {
    id: '7',
    name: 'Festive Burst',
    description:
      'A colorful medley of gerberas, carnations, and chrysanthemums to light up any celebration.',
    price: 37.99,
    occasions: ['birthday', 'congratulations', 'anniversary'],
  },
  {
    id: '8',
    name: 'Thankful Meadow',
    description:
      'Wildflower-inspired arrangement with rust-toned blooms to express sincere gratitude.',
    price: 32.99,
    occasions: ['thanks'],
  },
];

export default function InstantGiftsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const modal = useOverlayState();

  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | 'all'>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<
    (typeof TEMPLATES)[number] | null
  >(null);
  const [recipient, setRecipient] = useState({
    name: '',
    phone: '',
    address: '',
    message: '',
  });
  const [deliveryDate, setDeliveryDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredTemplates =
    selectedOccasion === 'all'
      ? TEMPLATES
      : TEMPLATES.filter((t) =>
          t.occasions.includes(selectedOccasion as Occasion),
        );

  const openQuickOrder = (template: (typeof TEMPLATES)[number]) => {
    if (!user) {
      router.push('/login');
      return;
    }
    setSelectedTemplate(template);
    setRecipient({ name: '', phone: '', address: '', message: '' });
    setDeliveryDate('');
    modal.open();
  };

  const handleQuickOrder = async () => {
    if (!user || !selectedTemplate) return;
    setSubmitting(true);
    try {
      await api.orders.create({
        templateId: selectedTemplate.id,
        recipient,
        deliveryDate: deliveryDate || undefined,
        orderType: 'instant',
      });
      modal.close();
      router.push('/orders');
    } catch {
      /* handled by api */
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-semibold tracking-tight">
          Instant Gifts
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Thoughtfully designed bouquets, ready in a click. Because caring
          shouldn&apos;t wait.
        </p>
      </div>

      {/* Occasion Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {OCCASIONS.map((occ) => (
          <Button
            key={occ.value}
            variant={selectedOccasion === occ.value ? 'primary' : 'outline'}
            size="sm"
            onPress={() =>
              setSelectedOccasion(occ.value as Occasion | 'all')
            }
          >
            {occ.label}
          </Button>
        ))}
      </div>

      <Separator />

      {/* Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground">
            No bouquets found for this occasion.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map((template) => (
            <Card
              key={template.id}
              className="border border-border flex flex-col"
            >
              <CardHeader className="pb-0 pt-4 px-4 flex-col items-start gap-2">
                <div className="w-full aspect-[4/3] bg-muted rounded-lg flex items-center justify-center">
                  <Sparkles className="size-10 text-muted-foreground" />
                </div>
                <p className="text-lg font-medium mt-2">{template.name}</p>
              </CardHeader>
              <CardContent className="px-4 pb-0 pt-2 flex-1 flex flex-col gap-3">
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {template.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {template.occasions.map((occ) => (
                    <Chip key={occ} size="sm" variant="soft" color="accent">
                      {occ}
                    </Chip>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="px-4 pb-4 pt-3 flex items-center justify-between">
                <span className="text-xl font-semibold">
                  ${template.price.toFixed(2)}
                </span>
                <Button
                  variant="primary"
                  size="sm"
                  onPress={() => openQuickOrder(template)}
                >
                  Quick Order
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Order Modal */}
      <Modal state={modal}>
        <ModalHeader className="flex flex-col gap-1">
          <p className="text-xl font-semibold">{selectedTemplate?.name}</p>
          <p className="text-sm text-muted-foreground font-normal">
            ${Number(selectedTemplate?.price).toFixed(2)}
          </p>
        </ModalHeader>
        <ModalBody className="gap-4">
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
            <Label>Gift Message (optional)</Label>
            <TextArea placeholder="Add a personal note..." />
          </TextField>
          <TextField value={deliveryDate} onChange={setDeliveryDate}>
            <Label>Delivery Date</Label>
            <Input type="date" />
          </TextField>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onPress={modal.close}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onPress={handleQuickOrder}
            isDisabled={submitting}
          >
            {submitting ? 'Ordering...' : 'Confirm Order'}
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}
