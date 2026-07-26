import React, { useState } from 'react';
import { DisputeTicket } from '../types';
import { 
  AlertTriangle, 
  MessageSquare, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldAlert, 
  X,
  FileText
} from 'lucide-react';

interface Props {
  disputes: DisputeTicket[];
  onResolveDispute: (id: string, notes: string) => void;
  onDismissDispute: (id: string) => void;
}

export const DisputesSection: React.FC<Props> = ({ disputes, onResolveDispute, onDismissDispute }) => {
  const [selectedDispute, setSelectedDispute] = useState<DisputeTicket | null>(null);
  const [resolutionNotes, setResolutionNotes] = useState('');

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDispute) return;
    onResolveDispute(selectedDispute.id, resolutionNotes || 'Issue reviewed and resolved by admin panel.');
    setSelectedDispute(null);
    setResolutionNotes('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Dispute & Complaint Resolution Panel</h2>
          <p className="text-sm text-[#414941] mt-1">
            Resolve match conflicts, turf double-booking claims, and equipment refund disputes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#9e4225]/10 text-[#9e4225] font-bold text-xs rounded-full flex items-center gap-1">
            <AlertTriangle size={13} /> Open Complaints: {disputes.filter(d => d.status !== 'resolved' && d.status !== 'dismissed').length}
          </span>
        </div>
      </div>

      {/* Disputes Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {disputes.map((ticket) => (
          <div 
            key={ticket.id} 
            className="bg-white rounded-2xl border border-[#e4e2e1] p-6 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#336942] uppercase tracking-wider">
                  Booking #{ticket.bookingCode}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  ticket.priority === 'urgent'
                    ? 'bg-[#9e4225] text-white'
                    : 'bg-[#E5F4FD] text-[#296483]'
                }`}>
                  {ticket.priority} Priority
                </span>
              </div>

              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                {ticket.category}
              </h3>
              <p className="text-xs text-[#414941] mt-1">
                Facility: <span className="font-bold text-[#1b1c1c]">{ticket.turfName}</span>
              </p>

              <div className="mt-3 p-3 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1] text-xs text-[#1b1c1c] leading-relaxed">
                "{ticket.description}"
              </div>
            </div>

            <div className="pt-3 border-t border-[#e4e2e1] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-[#414941] uppercase">Reporter</p>
                <p className="text-xs font-semibold text-[#1b1c1c]">{ticket.reporterName} ({ticket.reporterRole})</p>
                <p className="text-[10px] text-[#888888]">{ticket.createdAt}</p>
              </div>

              <div className="flex items-center gap-2">
                {ticket.status === 'resolved' ? (
                  <span className="text-xs font-bold text-[#336942] flex items-center gap-1">
                    <CheckCircle2 size={14} /> Resolved
                  </span>
                ) : ticket.status === 'dismissed' ? (
                  <span className="text-xs font-bold text-[#888888] flex items-center gap-1">
                    <XCircle size={14} /> Dismissed
                  </span>
                ) : (
                  <>
                    <button
                      onClick={() => onDismissDispute(ticket.id)}
                      className="px-3 py-1.5 border border-[#e4e2e1] text-[#414941] hover:text-[#9e4225] rounded-xl text-xs font-bold transition-all cursor-pointer"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => setSelectedDispute(ticket)}
                      className="px-4 py-1.5 bg-[#336942] hover:bg-[#275333] text-white rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer"
                    >
                      Resolve Issue
                    </button>
                  </>
                )}
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* RESOLUTION MODAL */}
      {selectedDispute && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1]">
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                Resolve Dispute #{selectedDispute.bookingCode}
              </h3>
              <button 
                onClick={() => setSelectedDispute(null)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleResolve} className="p-6 space-y-4">
              <div className="p-3 bg-[#f6f3f2] rounded-xl text-xs space-y-1">
                <p className="font-bold text-[#1b1c1c]">Category: {selectedDispute.category}</p>
                <p className="text-[#414941]">Turf: {selectedDispute.turfName}</p>
                <p className="text-[#414941]">Reporter: {selectedDispute.reporterName}</p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#414941] mb-1">
                  Admin Resolution Notes & Action *
                </label>
                <textarea
                  required
                  rows={3}
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="e.g. Verified partial lighting failure with venue manager. Authorized 50% credit refund to player account."
                  className="w-full p-3 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none focus:ring-2 focus:ring-[#336942]"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedDispute(null)}
                  className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold hover:bg-[#275333] shadow-xs"
                >
                  Confirm & Close Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
