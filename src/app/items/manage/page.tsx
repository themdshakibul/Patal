'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardContent,
  Chip,
  Button,
  TextField,
  Label,
  Input,
  TextArea,
} from '@heroui/react';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/features/ProtectedRoute';
import { api } from '@/lib/api';
import type { Item } from '@/types';

export default function ManageItemsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchItems = () => {
    if (!user) return;
    setLoading(true);
    api.items
      .getMine()
      .then((res) => setItems(res.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await api.items.delete(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch {
      alert('Failed to delete item.');
    }
  };

  const startEditing = (item: Item) => {
    setEditingId(item._id);
    setEditName(item.name);
    setEditDescription(item.description);
    setEditPrice(String(item.price));
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName('');
    setEditDescription('');
    setEditPrice('');
  };

  const saveEditing = async (id: string) => {
    setSaving(true);
    try {
      const res = await api.items.update(id, {
        name: editName,
        description: editDescription,
        price: parseFloat(editPrice),
      });
      setItems((prev) =>
        prev.map((item) => (item._id === id ? { ...item, ...res.item } : item))
      );
      setEditingId(null);
    } catch {
      alert('Failed to update item.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="flex flex-1 items-start justify-center px-4 py-16">
        <Card className="w-full max-w-4xl">
          <CardHeader className="flex flex-col items-center gap-2 pb-0 pt-6">
            <h1 className="text-2xl font-semibold tracking-tight">My Items</h1>
            <p className="text-sm text-muted-foreground">
              Manage your flowers and bouquets
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6 pt-4">
            {loading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <p className="text-muted-foreground">No items yet</p>
                <Link href="/items/add">
                  <Button variant="primary">Add Your First Item</Button>
                </Link>
              </div>
            ) : (
              <>
                <div className="flex justify-end">
                  <Link href="/items/add">
                    <Button variant="primary" size="sm">
                      Add New Item
                    </Button>
                  </Link>
                </div>
                <div className="flex flex-col gap-3">
                  {items.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-start justify-between gap-4 rounded-lg border border-default-200 p-4"
                    >
                      {editingId === item._id ? (
                        <div className="flex w-full flex-col gap-3">
                          <TextField value={editName} onChange={setEditName} isDisabled={saving}>
                            <Label>Name</Label>
                            <Input placeholder="Item name" />
                          </TextField>
                          <TextField value={editDescription} onChange={setEditDescription} isDisabled={saving}>
                            <Label>Description</Label>
                            <TextArea placeholder="Describe the item" />
                          </TextField>
                          <TextField value={editPrice} onChange={setEditPrice} isDisabled={saving}>
                            <Label>Price</Label>
                            <Input type="number" step="0.01" placeholder="0.00" />
                          </TextField>
                          <div className="flex gap-2">
                            <Button size="sm" variant="primary" isDisabled={saving} onPress={() => saveEditing(item._id)}>
                              {saving ? 'Saving...' : 'Save'}
                            </Button>
                            <Button size="sm" variant="secondary" isDisabled={saving} onPress={cancelEditing}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-1 flex-col gap-1">
                            <h3 className="text-lg font-semibold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              <Chip size="sm" variant="soft" color="default">
                                ${item.price.toFixed(2)}
                              </Chip>
                              <Chip
                                size="sm"
                                variant="soft"
                                color={item.origin === 'local' ? 'success' : 'warning'}
                              >
                                {item.origin}
                              </Chip>
                              <Chip size="sm" variant="soft" color="default">
                                {item.category}
                              </Chip>
                              <Chip size="sm" variant="soft" color="default">
                                Stock: {item.stock}
                              </Chip>
                              {item.occasion.map((occ) => (
                                <Chip key={occ} size="sm" variant="primary" color="accent">
                                  {occ}
                                </Chip>
                              ))}
                            </div>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <Button
                              size="sm"
                              variant="secondary"
                              onPress={() => startEditing(item)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="danger"
                              onPress={() => handleDelete(item._id)}
                            >
                              Delete
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
