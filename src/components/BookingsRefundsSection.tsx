import React, { useState } from 'react';
import { BookingRecord } from '../types';
import { 
  Calendar, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Filter, 
  ArrowUpRight, 
  Zap,
  Clock,
  DollarSign
} from 'lucide-react';

interface Props {
  bookings: BookingRecord[];
  onProcessRefund: (id: string) => void;
  onBatchProcessRefunds: () => void;
}

export const BookingsRefundsSection: React.FC<Props> = ({ 
  bookings, 
  onProcessRefund, 
  onBatchProcessRefunds 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const pendingRefunds = bookings.filter(b => b.status === 'refund_pending');

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.bookingCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.playerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          b.turfName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Bookings & Refund Operations</h2>
          <p className="text-sm text-[#414941] mt-1">
            Real-time match reservation audit, cancellation settlements, and automated refund queues.
          </p>
        </div>

        {/* Quick Stats Pills */}
        <div className="flex flex-wrap gap-2">
          <div className="px-3 py-1.5 bg-white border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c]">
            Active: <span className="text-[#336942]">{bookings.filter(b => b.status === 'upcoming').length}</span>
          </div>
          <div className="px-3 py-1.5 bg-[#9e4225]/10 border border-[#9e4225]/20 rounded-xl text-xs font-bold text-[#9e4225]">
            Refund Queue: <span>{pendingRefunds.length}</span>
          </div>
        </div>
      </div>

      {/* REFUND QUEUE BANNER */}
      <div className="bg-[#FAF9F6] border border-[#9e4225]/30 rounded-2xl p-6 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-[#9e4225] font-bold text-xs uppercase tracking-wider mb-1">
              <RotateCcw size={16} /> Financial Settlement Queue
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1b1c1c]">
              {pendingRefunds.length} Cancelled Bookings Pending Refund
            </h3>
            <p className="text-xs text-[#414941] mt-0.5">
              Approved user cancellations awaiting instant gateway refund processing.
            </p>
          </div>

          <button
            onClick={onBatchProcessRefunds}
            disabled={pendingRefunds.length === 0}
            className="px-6 py-3 bg-[#9e4225] hover:bg-[#7e341d] disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2 self-start md:self-auto"
          >
            <Zap size={14} /> Batch Process All Refunds
          </button>
        </div>

        {/* Pending Refund Cards */}
        {pendingRefunds.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            {pendingRefunds.map((refund) => (
              <div 
                key={refund.id}
                className="bg-white p-4 rounded-xl border border-[#e4e2e1] shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#888888]">
                    <span>{refund.bookingCode}</span>
                    <span className="px-2 py-0.5 bg-[#9e4225]/10 text-[#9e4225] rounded-full uppercase text-[9px]">
                      Cancelled
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-[#1b1c1c] mt-1">{refund.playerName}</h4>
                  <p className="text-xs text-[#414941]">{refund.turfName}</p>
                </div>

                <div className="pt-3 mt-3 border-t border-dashed border-[#e4e2e1] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#414941] block uppercase font-bold">Amount</span>
                    <span className="font-bold text-base text-[#9e4225]">${refund.price.toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => onProcessRefund(refund.id)}
                    className="px-3 py-1.5 bg-[#9e4225]/10 hover:bg-[#9e4225] text-[#9e4225] hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    Process Refund
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#e4e2e1] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-[#414941]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search code, player, or turf..."
            className="w-full pl-10 pr-4 py-2 bg-[#f6f3f2] border-none rounded-xl text-xs text-[#1b1c1c] placeholder-[#888888] outline-none focus:ring-2 focus:ring-[#336942]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#414941]">Status Filter:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-2 bg-[#f6f3f2] border border-transparent hover:border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
            <option value="refund_pending">Refund Pending</option>
            <option value="refunded">Refunded</option>
            <option value="disputed">Disputed</option>
          </select>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                <th className="px-6 py-4">Booking Code</th>
                <th className="px-6 py-4">Player</th>
                <th className="px-6 py-4">Turf & Sport</th>
                <th className="px-6 py-4">Match Slot</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
              {filteredBookings.map((b) => (
                <tr key={b.id} className="hover:bg-[#fcf9f8] transition-colors">
                  <td className="px-6 py-4 font-bold text-[#336942]">
                    {b.bookingCode}
                  </td>

                  <td className="px-6 py-4 font-medium">
                    <p>{b.playerName}</p>
                    <p className="text-[10px] text-[#414941]">{b.playerEmail}</p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="font-bold">{b.turfName}</p>
                    <p className="text-[10px] text-[#296483] font-semibold">{b.sport}</p>
                  </td>

                  <td className="px-6 py-4 text-[#414941]">
                    <div className="flex items-center gap-1">
                      <Clock size={13} className="text-[#336942]" />
                      <span>{b.dateTime}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-bold">
                    ${b.price.toFixed(2)}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      b.status === 'upcoming' 
                        ? 'bg-[#E5F4FD] text-[#296483]'
                        : b.status === 'completed'
                        ? 'bg-[#5A9A67]/15 text-[#336942]'
                        : b.status === 'refund_pending'
                        ? 'bg-[#9e4225]/15 text-[#9e4225]'
                        : b.status === 'refunded'
                        ? 'bg-[#f0eded] text-[#888888]'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {b.status.replace('_', ' ')}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    {b.status === 'refund_pending' ? (
                      <button
                        onClick={() => onProcessRefund(b.id)}
                        className="px-3 py-1 bg-[#9e4225] text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Refund
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#888888]">Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
