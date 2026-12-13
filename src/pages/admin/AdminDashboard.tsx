import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, UtensilsCrossed, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { orderApi } from '../../lib/orderApi';
import { dishApi } from '../../lib/dishApi';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import type { OrderWithItems } from '../../types';

interface Stats {
  totalDishes: number;
  totalOrders: number;
  pending: number;
  delivered: number;
}

function StatCard({ icon: Icon, label, value, color }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number | string;
  color: string;
}) {
  return (
    <div className="bg-[#111111] border border-[#1E1E1E] rounded-xl p-5 sm:p-6">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
        style={{ background: 'transparent' }}
      >
        <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="text-[#F5F5F5] text-2xl sm:text-3xl font-semibold font-display mb-1">{value}</div>
      <div className="text-[#6B6B6B] text-xs sm:text-sm">{label}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    document.title = 'Dashboard — Savoria Admin';
  }, []);
  const [recentOrders, setRecentOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // All setState inside the async function — never in effect body
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [orderStats, dishes, { orders }] = await Promise.all([
        orderApi.getStats(),
        dishApi.getAllAdmin(),
        orderApi.getAll({ pageSize: 8 }),
      ]);
      setStats({
        totalDishes: dishes.length,
        totalOrders: orderStats['total'] ?? 0,
        pending: orderStats['pending'] ?? 0,
        delivered: orderStats['delivered'] ?? 0,
      });
      setRecentOrders(orders);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">
          Welcome back, <span className="text-[#C9A050]">Admin</span>
        </h1>
        <p className="text-[#6B6B6B] text-sm mt-1">{today}</p>
        <p className="text-[#3A3A3A] text-xs mt-0.5">{user?.email}</p>
      </div>

      {loading && (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      )}

      {!loading && error && (
        <ErrorState title="Failed to load dashboard" message={error} onRetry={fetchData} />
      )}

      {!loading && !error && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <StatCard icon={UtensilsCrossed} label="Total Dishes" value={stats?.totalDishes ?? 0} color="bg-[#C9A050]/10 text-[#C9A050]" />
            <StatCard icon={ShoppingBag} label="Total Orders" value={stats?.totalOrders ?? 0} color="bg-blue-500/10 text-blue-400" />
            <StatCard icon={Clock} label="Pending" value={stats?.pending ?? 0} color="bg-amber-500/10 text-amber-400" />
            <StatCard icon={CheckCircle2} label="Delivered" value={stats?.delivered ?? 0} color="bg-emerald-500/10 text-emerald-400" />
          </div>

          {/* Recent orders table */}
          <div className="bg-[#111111] border border-[#1E1E1E] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-[#1E1E1E]">
              <h2 className="font-display text-base sm:text-lg text-[#F5F5F5]">Recent Orders</h2>
              <Link
                to="/admin/orders"
                className="text-[#C9A050] text-xs font-medium flex items-center gap-1 hover:gap-2 transition-all"
              >
                See All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <EmptyState
                icon={<ShoppingBag className="w-12 h-12" />}
                title="No orders yet"
                description="Orders placed by customers will appear here."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[560px]">
                  <thead>
                    <tr className="border-b border-[#1E1E1E]">
                      {['Order ID', 'Customer', 'Dish', 'Total', 'Status', 'Date'].map((h) => (
                        <th key={h} className="text-left text-[#4A4A4A] text-xs tracking-widest uppercase font-medium px-4 sm:px-6 py-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b border-[#1A1A1A] hover:bg-[#1A1A1A] transition-colors">
                        <td className="px-4 sm:px-6 py-3.5">
                          <Link to="/admin/orders" className="text-[#C9A050] font-mono text-xs hover:underline">
                            #{order.id.slice(0, 8)}
                          </Link>
                        </td>
                        <td className="px-4 sm:px-6 py-3.5 text-[#9A9A9A] text-sm">{order.customer_name}</td>
                        <td className="px-4 sm:px-6 py-3.5 text-[#9A9A9A] text-sm">{order.order_items[0]?.dish_name ?? '—'}</td>
                        <td className="px-4 sm:px-6 py-3.5 text-[#C9A050] font-medium text-sm whitespace-nowrap">${order.total_price.toFixed(2)}</td>
                        <td className="px-4 sm:px-6 py-3.5"><StatusBadge status={order.status} /></td>
                        <td className="px-4 sm:px-6 py-3.5 text-[#4A4A4A] text-xs whitespace-nowrap">
                          {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
