'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardContent, Chip, Button } from '@heroui/react';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/features/ProtectedRoute';
import { api } from '@/lib/api';
import type { OrderStatus, OrderType } from '@/types';

interface Order {
  _id: string;
  recipient: string;
  type: OrderType;
  status: OrderStatus;
  total: number;
  createdAt: string;
}

const statusColorMap: Record<OrderStatus, 'warning' | 'default' | 'accent' | 'success' | 'danger'> = {
  pending: 'warning',
  confirmed: 'default',
  preparing: 'accent',
  delivered: 'success',
  cancelled: 'danger',
};

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    api.orders
      .getMine()
      .then((res) => setOrders(res.orders as Order[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <ProtectedRoute>
      <div className="flex flex-1 items-start justify-center px-4 py-16">
        <Card className="w-full max-w-4xl">
          <CardHeader className="flex flex-col items-center gap-2 pb-0 pt-6">
            <h1 className="text-2xl font-semibold tracking-tight">My Orders</h1>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pb-6 pt-4">
            {loading ? (
              <div className="flex justify-center py-8">Loading...</div>
            ) : orders.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-8">
                <p className="text-muted-foreground">No orders yet</p>
                <Link href="/shop">
                  <Button variant="primary">Browse Flowers</Button>
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-default-200 text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Recipient</th>
                      <th className="pb-3 font-medium">Type</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id} className="border-b border-default-100">
                        <td className="py-3">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3">{order.recipient}</td>
                        <td className="py-3 capitalize">{order.type}</td>
                        <td className="py-3">
                          <Chip
                            color={statusColorMap[order.status]}
                            variant="soft"
                            size="sm"
                          >
                            {order.status}
                          </Chip>
                        </td>
                        <td className="py-3 text-right font-medium">
                          ${order.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}
