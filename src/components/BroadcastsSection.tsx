import React, { useState } from 'react';
import { SystemBroadcast } from '../types';
import { 
  Send, 
  Radio, 
  Smartphone, 
  Mail, 
  Bell, 
  Users, 
  Plus, 
  X,
  CheckCircle2,
  Clock
} from 'lucide-react';

interface Props {
  broadcasts: SystemBroadcast[];
  onSendBroadcast: (newBroadcast: Omit<SystemBroadcast, 'id' | 'sentAt' | 'recipientsCount' | 'status'>) => void;
}

export const BroadcastsSection: React.FC<Props> = ({ broadcasts, onSendBroadcast }) => {
  const [isCreating, setIsCreating] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'all' | 'push' | 'sms' | 'email'>('all');
  const [targetAudience, setTargetAudience] = useState<'all' | 'players' | 'turf_managers'>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) return;

    onSendBroadcast({
      title,
      message,
      channel,
      targetAudience
    });

    setIsCreating(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setMessage('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Notification & Broadcast System</h2>
          <p className="text-sm text-[#414941] mt-1">
            Send real-time push notifications, SMS alerts, and email broadcasts to platform users and turf owners.
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="px-5 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Send size={15} /> Compose New Broadcast
        </button>
      </div>

      {/* Broadcast Channels Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#e4e2e1] shadow-xs flex items-center gap-4">
          <div className="p-3 bg-[#336942]/10 text-[#336942] rounded-xl">
            <Bell size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-[#414941]">App Push Notification</p>
            <p className="font-serif text-lg font-bold text-[#1b1c1c]">12,504 Active Tokens</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e4e2e1] shadow-xs flex items-center gap-4">
          <div className="p-3 bg-[#296483]/10 text-[#296483] rounded-xl">
            <Smartphone size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-[#414941]">SMS Mobile Gateway</p>
            <p className="font-serif text-lg font-bold text-[#1b1c1c]">10,890 Verified Numbers</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#e4e2e1] shadow-xs flex items-center gap-4">
          <div className="p-3 bg-[#9e4225]/10 text-[#9e4225] rounded-xl">
            <Mail size={22} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase text-[#414941]">Email Digest Delivery</p>
            <p className="font-serif text-lg font-bold text-[#1b1c1c]">12,788 Subscribers</p>
          </div>
        </div>
      </div>

      {/* Broadcast History Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
        <div className="p-5 border-b border-[#e4e2e1] bg-[#fcf9f8]">
          <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">Broadcast History Log</h3>
          <p className="text-xs text-[#414941]">Sent system alerts and audience reach performance.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                <th className="px-6 py-4">Title & Message</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Audience</th>
                <th className="px-6 py-4">Recipients</th>
                <th className="px-6 py-4">Sent At</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
              {broadcasts.map((bc) => (
                <tr key={bc.id} className="hover:bg-[#fcf9f8] transition-colors">
                  
                  <td className="px-6 py-4 max-w-sm">
                    <p className="font-bold text-[#1b1c1c]">{bc.title}</p>
                    <p className="text-[11px] text-[#414941] truncate mt-0.5">{bc.message}</p>
                  </td>

                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-[#E5F4FD] text-[#296483] rounded-full text-[10px] font-bold uppercase">
                      {bc.channel}
                    </span>
                  </td>

                  <td className="px-6 py-4 capitalize font-medium text-[#414941]">
                    {bc.targetAudience.replace('_', ' ')}
                  </td>

                  <td className="px-6 py-4 font-bold text-[#336942]">
                    {bc.recipientsCount.toLocaleString()} Reach
                  </td>

                  <td className="px-6 py-4 text-[#414941] text-[11px]">
                    {bc.sentAt}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#336942]">
                      <CheckCircle2 size={13} /> Sent
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* COMPOSE BROADCAST MODAL */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1]">
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                Send System Broadcast
              </h3>
              <button 
                onClick={() => setIsCreating(false)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Broadcast Headline / Subject *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Scheduled Pitch Maintenance Warning"
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none focus:ring-2 focus:ring-[#336942]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Message Body *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter broadcast message details..."
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Delivery Channels
                  </label>
                  <select
                    value={channel}
                    onChange={(e) => setChannel(e.target.value as any)}
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none"
                  >
                    <option value="all">All Channels (Push + SMS + Email)</option>
                    <option value="push">Push Notification Only</option>
                    <option value="sms">SMS Text Message</option>
                    <option value="email">Email Broadcast</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Target Segment
                  </label>
                  <select
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value as any)}
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none"
                  >
                    <option value="all">Entire Platform Community</option>
                    <option value="players">Players Only</option>
                    <option value="turf_managers">Turf Owners & Managers Only</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-[#E5F4FD] rounded-xl text-xs text-[#296483] flex items-center gap-2">
                <Radio size={16} className="shrink-0 animate-pulse" />
                <span>Estimated reach: <strong>12,504 recipients</strong> will receive this dispatch immediately.</span>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold hover:bg-[#275333] shadow-xs flex items-center gap-1.5"
                >
                  <Send size={14} /> Dispatch Broadcast Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
