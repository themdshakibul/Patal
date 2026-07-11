'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Chip,
  TextField,
  Label,
  Input,
  TextArea,
} from '@heroui/react';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPopover,
} from '@heroui/react';
import { ListBox, ListBoxItem } from '@heroui/react';
import ProtectedRoute from '@/components/features/ProtectedRoute';
import { api } from '@/lib/api';
import type { Occasion, Origin } from '@/types';

const occasions: Occasion[] = [
  'birthday',
  'apology',
  'sympathy',
  'love',
  'congratulations',
  'anniversary',
  'thanks',
];

export default function AddItemPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [origin, setOrigin] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [selectedOccasions, setSelectedOccasions] = useState<Occasion[]>([]);
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleOccasion = (occ: Occasion) => {
    setSelectedOccasions((prev) =>
      prev.includes(occ) ? prev.filter((o) => o !== occ) : [...prev, occ]
    );
  };

  const addImage = () => {
    const url = imageUrl.trim();
    if (!url) return;
    if (images.includes(url)) return;
    setImages((prev) => [...prev, url]);
    setImageUrl('');
  };

  const removeImage = (url: string) => {
    setImages((prev) => prev.filter((u) => u !== url));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !description || !price || !origin || !category || !stock) {
      setError('All fields are required.');
      return;
    }

    if (selectedOccasions.length === 0) {
      setError('Select at least one occasion.');
      return;
    }

    setLoading(true);

    try {
      await api.items.create({
        name,
        description,
        price: parseFloat(price),
        origin: origin as Origin,
        category: category as 'flower' | 'bouquet',
        occasion: selectedOccasions,
        stock: parseInt(stock, 10),
        images,
      });
      router.push('/items/manage');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to add item.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="flex flex-1 items-start justify-center px-4 py-16">
        <Card className="w-full max-w-lg">
          <CardHeader className="flex flex-col items-center gap-2 pb-0 pt-6">
            <h1 className="text-2xl font-semibold tracking-tight">Add Item</h1>
            <p className="text-sm text-muted-foreground">
              Add a new flower or bouquet to your shop
            </p>
          </CardHeader>
          <CardContent className="pb-6 pt-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <TextField value={name} onChange={setName} isRequired isDisabled={loading}>
                <Label>Name</Label>
                <Input placeholder="Item name" />
              </TextField>

              <TextField value={description} onChange={setDescription} isRequired isDisabled={loading}>
                <Label>Description</Label>
                <TextArea placeholder="Describe the item" />
              </TextField>

              <TextField value={price} onChange={setPrice} isRequired isDisabled={loading}>
                <Label>Price</Label>
                <Input type="number" step="0.01" placeholder="0.00" />
              </TextField>

              <div className="flex flex-col gap-1.5">
                <Label>Origin</Label>
                <Select
                  selectedKey={origin}
                  onSelectionChange={(key) => setOrigin(key as string)}
                  isDisabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopover>
                    <ListBox>
                      <ListBoxItem id="local">Local</ListBoxItem>
                      <ListBoxItem id="imported">Imported</ListBoxItem>
                    </ListBox>
                  </SelectPopover>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Category</Label>
                <Select
                  selectedKey={category}
                  onSelectionChange={(key) => setCategory(key as string)}
                  isDisabled={loading}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectPopover>
                    <ListBox>
                      <ListBoxItem id="flower">Flower</ListBoxItem>
                      <ListBoxItem id="bouquet">Bouquet</ListBoxItem>
                    </ListBox>
                  </SelectPopover>
                </Select>
              </div>

              <TextField value={stock} onChange={setStock} isRequired isDisabled={loading}>
                <Label>Stock</Label>
                <Input type="number" placeholder="0" />
              </TextField>

              <div className="flex flex-col gap-2">
                <p className="text-sm text-foreground font-medium">Image URLs</p>
                <div className="flex gap-2">
                  <TextField value={imageUrl} onChange={setImageUrl} className="flex-1">
                    <Input placeholder="https://example.com/image.jpg" />
                  </TextField>
                  <Button type="button" variant="secondary" onPress={addImage} isDisabled={loading}>
                    Add
                  </Button>
                </div>
                {images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {images.map((url) => (
                      <div key={url} className="relative group">
                        <img
                          src={url}
                          alt=""
                          className="h-16 w-16 rounded-md object-cover border border-default-200"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <button
                          type="button"
                          className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeImage(url)}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-sm text-foreground font-medium">Occasions</p>
                <div className="flex flex-wrap gap-2">
                  {occasions.map((occ) => (
                    <Chip
                      key={occ}
                      variant={selectedOccasions.includes(occ) ? 'primary' : 'soft'}
                      color={selectedOccasions.includes(occ) ? 'accent' : 'default'}
                      className="cursor-pointer"
                      onClick={() => toggleOccasion(occ)}
                    >
                      {occ.charAt(0).toUpperCase() + occ.slice(1)}
                    </Chip>
                  ))}
                </div>
              </div>

              {error && <p className="text-sm text-destructive">{error}</p>}

              <Button type="submit" variant="primary" isDisabled={loading} fullWidth>
                {loading ? 'Adding...' : 'Add Item'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
