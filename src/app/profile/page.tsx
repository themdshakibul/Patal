'use client';

import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  TextField,
  Label,
  Input,
} from '@heroui/react';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/features/ProtectedRoute';
import { api } from '@/lib/api';

export default function ProfilePage() {
  const { user, token } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!user) return null;

  const memberSince = new Date(user.memberSince).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSave = async () => {
    setError('');
    setSuccess(false);
    setSaving(true);
    try {
      const res = await api.auth.updateProfile({ name, email, phone });
      setSuccess(true);
      setEditing(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update profile.';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone ?? '');
    setEditing(false);
    setError('');
  };

  return (
    <ProtectedRoute>
      <div className="flex flex-1 items-start justify-center px-4 py-16">
        <Card className="w-full max-w-lg">
          <CardHeader className="flex flex-col items-center gap-2 pb-0 pt-6">
            <h1 className="text-2xl font-semibold tracking-tight">My Profile</h1>
            <p className="text-sm text-muted-foreground">Member since {memberSince}</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6 pt-4">
            {editing ? (
              <>
                <TextField value={name} onChange={setName} isDisabled={saving}>
                  <Label>Name</Label>
                  <Input placeholder="Your name" />
                </TextField>
                <TextField value={email} onChange={setEmail} isDisabled={saving}>
                  <Label>Email</Label>
                  <Input type="email" placeholder="Your email" />
                </TextField>
                <TextField value={phone} onChange={setPhone} isDisabled={saving}>
                  <Label>Phone</Label>
                  <Input placeholder="Your phone number" />
                </TextField>
                {error && <p className="text-sm text-destructive">{error}</p>}
                {success && (
                  <p className="text-sm text-success">Profile updated successfully!</p>
                )}
                <div className="flex gap-3">
                  <Button variant="primary" isDisabled={saving} onPress={handleSave}>
                    {saving ? 'Saving...' : 'Save'}
                  </Button>
                  <Button variant="secondary" isDisabled={saving} onPress={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="text-base font-medium">{user.name}</p>
                </div>
                <hr className="border-t border-default-200" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="text-base font-medium">{user.email}</p>
                </div>
                <hr className="border-t border-default-200" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="text-base font-medium">{user.phone || 'Not provided'}</p>
                </div>
                <Button variant="secondary" fullWidth onPress={() => setEditing(true)}>
                  Edit Profile
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
