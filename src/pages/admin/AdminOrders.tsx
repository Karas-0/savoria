import { useEffect, useState, useCallback } from 'react';
import { Search, Eye, X, RefreshCw, ShoppingBag } from 'lucide-react';
import { orderApi } from '../../lib/orderApi';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useToast } from '../../components/ui/Toast';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import type { OrderWithItems, OrderStatus } from '../../types';

const STATUSES: { value: OrderStatus | ''; label: string }[] = [
  { value: '', label: 'All Orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'preparing', label: 'Preparing' },
  { value: 'out_for_delivery', label: 'Out for Delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const ALL_STATUSES: OrderStatus[] = [
  'pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled',
];

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending', confirmed: 'Confirmed', preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery', delivered: 'Delivered', cancelled: 'Cancelled',
};

export default function AdminOrders() {
  const { toast } = useToast();

  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | ''>('');
  const [selected, setSelected] = useState<OrderWithItems | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Manage Orders — Savoria Admin';
  }, []);

  // All setState inside the async function — none in effect body
  const fetchData = useCallback(async (s: string, sf: OrderStatus | '') => {
    setLoading(true);
    setError(null);
    try {
      const { orders: o } = await orderApi.getAll({
        status: s ? undefined : (sf || undefined),
        search: s || undefined,
        pageSize: 50,
      });
      setOrders(o);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load orders.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(search, statusFilter);
  }, [fetchData, search, statusFilter]);

  // Auto-refresh every 30 s
  useEffect(() => {
    const id = setInterval(() => fetchData(search, statusFilter), 30_000);
    return () => clearInterval(id);
  }, [fetchData, search, statusFilter]);

  const handleRefresh = () => fetchData(search, statusFilter);

  const updateStatus = async (orderId: string, status: OrderStatus) => {
    setUpdating(orderId);
    try {
      await orderApi.updateStatus(orderId, status);
      toast('Status updated', 'success');
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
      setSelected((prev) => prev?.id === orderId ? { ...prev, status } : prev);
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Failed to update status', 'error');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">Orders</h1>
          <p className="text-[#6B6B6B] text-sm mt-1">{orders.length} orders shown</p>
        </div>
        <button
          onClick={handleRefresh}
          className="inline-flex items-center gap-2 border border-[#2A2A2A] text-[#6B6B6B] hover:text-[#F5F5F5] px-4 py-2.5 rounded-lg text-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A4A4A]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer or phone..."
            className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#C9A050]/40 rounded-lg pl-9 pr-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#4A4A4A] outline-none transition-colors"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as OrderStatus | '')}
          className="bg-[#111111] border border-[#2A2A2A] focus:border-[#C9A050]/40 rounded-lg px-4 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors"
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-[#111111] border border-[#1E1E1E] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : error ? (
          <ErrorState title="Could not load orders" message={error} onRetry={handleRefresh} />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-12 h-12" />}
            title={statusFilter || search ? 'No orders match your filters' : 'No orders yet'}
            description={
              statusFilter || search
                ? 'Try adjusting your search or status filter.'
                : 'Customer orders will appear here as they come in.'
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-[#1E1E1E]">
                  {['ID', 'Customer', 'Dish', 'Total', 'Status', 'Date', ''].map((h, i) => (
                    <th key={i} className="text-left text-[#4A4A4A] text-xs tracking-widest uppercase font-medium px-4 sm:px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-[#1A1A1A] hover:bg-[#1A1A1A] transition-colors">
                    <td className="px-4 sm:px-5 py-3.5">
                      <span className="text-[#C9A050] font-mono text-xs">#{order.id.slice(0, 8)}</span>
                    </td>
                    <td className="px-4 sm:px-5 py-3.5">
                      <div className="text-[#F5F5F5] font-medium text-sm">{order.customer_name}</div>
                      <div className="text-[#4A4A4A] text-xs mt-0.5">{order.customer_phone}</div>
                    </td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#9A9A9A] text-sm">
                      <span className="truncate block max-w-[120px]">{order.order_items[0]?.dish_name ?? '—'}</span>
                      {(order.order_items[0]?.quantity ?? 0) > 1 && (
                        <span className="text-[#4A4A4A] text-xs">×{order.order_items[0]?.quantity}</span>
                      )}
                    </td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#C9A050] font-semibold text-sm whitespace-nowrap">
                      ${order.total_price.toFixed(2)}
                    </td>
                    <td className="px-4 sm:px-5 py-3.5"><StatusBadge status={order.status} /></td>
                    <td className="px-4 sm:px-5 py-3.5 text-[#4A4A4A] text-xs whitespace-nowrap">
                      {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </td>
                    <td className="px-4 sm:px-5 py-3.5">
                      <button
                        onClick={() => setSelected(order)}
                        className="p-1.5 text-[#4A4A4A] hover:text-[#C9A050] hover:bg-[#C9A050]/5 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative bg-[#111111] border-l border-[#2A2A2A] w-full max-w-md h-full overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2A2A2A] sticky top-0 bg-[#111111] z-10">
              <h2 className="font-display text-lg text-[#F5F5F5]">Order Details</h2>
              <button onClick={() => setSelected(null)} className="p-1.5 text-[#4A4A4A] hover:text-[#F5F5F5] hover:bg-[#1A1A1A] rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-5">
              <div>
                <label className="block text-xs text-[#4A4A4A] tracking-widest uppercase font-medium mb-2">Update Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value as OrderStatus)}
                  disabled={!!updating}
                  className="w-full bg-[#1A1A1A] border border-[#2A2A2A] focus:border-[#C9A050]/40 rounded-lg px-4 py-2.5 text-sm text-[#F5F5F5] outline-none transition-colors"
                >
                  {ALL_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                </select>
              </div>

              <InfoSection title="Customer">
                <InfoRow label="Name" value={selected.customer_name} />
                <InfoRow label="Phone" value={selected.customer_phone} />
                <InfoRow label="Address" value={selected.delivery_address} />
                {selected.notes && <InfoRow label="Notes" value={selected.notes} />}
              </InfoSection>

              <InfoSection title="Order">
                <InfoRow label="Order ID" value={`#${selected.id.slice(0, 8)}`} mono />
                <InfoRow label="Date" value={new Date(selected.created_at).toLocaleString()} />
                <InfoRow label="Status" value={STATUS_LABELS[selected.status]} />
              </InfoSection>

              <InfoSection title="Items">
                {selected.order_items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm py-2 border-b border-[#1E1E1E] last:border-0">
                    <div>
                      <div className="text-[#F5F5F5]">{item.dish_name}</div>
                      <div className="text-[#4A4A4A] text-xs">${item.unit_price.toFixed(2)} × {item.quantity}</div>
                    </div>
                    <div className="text-[#C9A050] font-semibold">${item.subtotal.toFixed(2)}</div>
                  </div>
                ))}
                <div className="flex justify-between font-semibold pt-2 mt-1">
                  <span className="text-[#9A9A9A]">Total</span>
                  <span className="text-[#C9A050]">${selected.total_price.toFixed(2)}</span>
                </div>
              </InfoSection>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#0D0D0D] border border-[#1E1E1E] rounded-xl p-4">
      <h3 className="text-[#4A4A4A] text-xs tracking-widest uppercase font-medium mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-[#4A4A4A] flex-shrink-0">{label}</span>
      <span className={`text-[#9A9A9A] text-right break-all ${mono ? 'font-mono text-xs' : ''}`}>{value}</span>
    </div>
  );
}
