import React, { useState } from 'react';
import { 
  TurfListing, 
  PlatformUser, 
  BookingRecord, 
  PayoutRecord, 
  DisputeTicket, 
  PromoPost, 
  SystemBroadcast 
} from '../types';
import { 
  initialTurfs, 
  initialUsers, 
  initialBookings, 
  initialPayouts, 
  initialDisputes, 
  initialPromos, 
  initialBroadcasts 
} from '../data/mockData';

// Section Components
import { TurfApprovalsSection } from './TurfApprovalsSection';
import { UserManagementSection } from './UserManagementSection';
import { TurfDirectorySection } from './TurfDirectorySection';
import { BookingsRefundsSection } from './BookingsRefundsSection';
import { PayoutsCommissionSection } from './PayoutsCommissionSection';
import { DisputesSection } from './DisputesSection';
import { PromoCMSSection } from './PromoCMSSection';
import { AnalyticsSection } from './AnalyticsSection';
import { BroadcastsSection } from './BroadcastsSection';

import { 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Zap, 
  ShieldCheck, 
  Megaphone,
  Radio,
  Eye,
  Plus,
  Sparkles
} from 'lucide-react';

interface Props {
  activeTab?: string;
  onNavigateTab?: (tab: string) => void;
}

export const AdminDashboard: React.FC<Props> = ({ activeTab = 'dashboard', onNavigateTab }) => {
  // Master Platform State
  const [turfs, setTurfs] = useState<TurfListing[]>(initialTurfs);
  const [users, setUsers] = useState<PlatformUser[]>(initialUsers);
  const [bookings, setBookings] = useState<BookingRecord[]>(initialBookings);
  const [payouts, setPayouts] = useState<PayoutRecord[]>(initialPayouts);
  const [disputes, setDisputes] = useState<DisputeTicket[]>(initialDisputes);
  const [promos, setPromos] = useState<PromoPost[]>(initialPromos);
  const [broadcasts, setBroadcasts] = useState<SystemBroadcast[]>(initialBroadcasts);
  const [globalCommissionRate, setGlobalCommissionRate] = useState<number>(8.5);

  // Handlers for Turf Approvals
  const handleApproveTurf = (id: string) => {
    setTurfs(prev => prev.map(t => t.id === id ? { ...t, status: 'approved' } : t));
  };

  const handleRejectTurf = (id: string) => {
    setTurfs(prev => prev.map(t => t.id === id ? { ...t, status: 'rejected' } : t));
  };

  const handleToggleFeatureTurf = (id: string) => {
    setTurfs(prev => prev.map(t => t.id === id ? { ...t, isFeatured: !t.isFeatured } : t));
  };

  const handleToggleDeactivateTurf = (id: string) => {
    setTurfs(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'deactivated' ? 'approved' : 'deactivated' } : t));
  };

  const handleAddTurf = (newTurfData: Omit<TurfListing, 'id' | 'submittedAt'>) => {
    const newListing: TurfListing = {
      ...newTurfData,
      id: `turf-${Date.now()}`,
      submittedAt: new Date().toLocaleString()
    };
    setTurfs(prev => [newListing, ...prev]);
  };

  const handleUpdateTurf = (updatedTurf: TurfListing) => {
    setTurfs(prev => prev.map(t => t.id === updatedTurf.id ? updatedTurf : t));
  };

  // Handlers for Users
  const handleToggleSuspendUser = (uid: string) => {
    setUsers(prev => prev.map(u => u.uid === uid ? { ...u, status: u.status === 'suspended' ? 'active' : 'suspended' } : u));
  };

  const handleToggleVerifyUser = (uid: string) => {
    setUsers(prev => prev.map(u => u.uid === uid ? { ...u, isVerified: !u.isVerified } : u));
  };

  // Handlers for Bookings & Refunds
  const handleProcessRefund = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'refunded' } : b));
  };

  const handleBatchProcessRefunds = () => {
    setBookings(prev => prev.map(b => b.status === 'refund_pending' ? { ...b, status: 'refunded' } : b));
  };

  // Handlers for Payouts
  const handleMarkPaid = (id: string) => {
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, status: 'paid', balance: 0 } : p));
  };

  const handleBulkPayout = () => {
    setPayouts(prev => prev.map(p => ({ ...p, status: 'paid', balance: 0 })));
  };

  // Handlers for Disputes
  const handleResolveDispute = (id: string, notes: string) => {
    setDisputes(prev => prev.map(d => d.id === id ? { ...d, status: 'resolved', resolutionNotes: notes } : d));
  };

  const handleDismissDispute = (id: string) => {
    setDisputes(prev => prev.map(d => d.id === id ? { ...d, status: 'dismissed' } : d));
  };

  // Handlers for Promo CMS
  const handleCreatePromo = (newPost: Omit<PromoPost, 'id' | 'publishDate' | 'clicks'>) => {
    const post: PromoPost = {
      ...newPost,
      id: `promo-${Date.now()}`,
      publishDate: new Date().toISOString().split('T')[0],
      clicks: 0
    };
    setPromos(prev => [post, ...prev]);
  };

  const handleDeletePromo = (id: string) => {
    setPromos(prev => prev.filter(p => p.id !== id));
  };

  // Handlers for Broadcasts
  const handleSendBroadcast = (newBroadcastData: Omit<SystemBroadcast, 'id' | 'sentAt' | 'recipientsCount' | 'status'>) => {
    const bc: SystemBroadcast = {
      ...newBroadcastData,
      id: `bc-${Date.now()}`,
      sentAt: new Date().toLocaleString(),
      recipientsCount: 12504,
      status: 'sent'
    };
    setBroadcasts(prev => [bc, ...prev]);
  };

  // Render Sub-Section based on activeTab
  if (activeTab === 'approvals') {
    return <TurfApprovalsSection turfs={turfs} onApprove={handleApproveTurf} onReject={handleRejectTurf} />;
  }

  if (activeTab === 'users') {
    return <UserManagementSection users={users} onToggleSuspend={handleToggleSuspendUser} onToggleVerify={handleToggleVerifyUser} />;
  }

  if (activeTab === 'turfs') {
    return (
      <TurfDirectorySection 
        turfs={turfs} 
        onToggleFeature={handleToggleFeatureTurf} 
        onToggleDeactivate={handleToggleDeactivateTurf}
        onAddTurf={handleAddTurf}
        onUpdateTurf={handleUpdateTurf}
      />
    );
  }

  if (activeTab === 'bookings') {
    return <BookingsRefundsSection bookings={bookings} onProcessRefund={handleProcessRefund} onBatchProcessRefunds={handleBatchProcessRefunds} />;
  }

  if (activeTab === 'payouts') {
    return (
      <PayoutsCommissionSection 
        payouts={payouts} 
        globalCommissionRate={globalCommissionRate}
        onUpdateCommissionRate={setGlobalCommissionRate}
        onMarkPaid={handleMarkPaid}
        onBulkPayout={handleBulkPayout}
      />
    );
  }

  if (activeTab === 'disputes') {
    return <DisputesSection disputes={disputes} onResolveDispute={handleResolveDispute} onDismissDispute={handleDismissDispute} />;
  }

  if (activeTab === 'promo') {
    return <PromoCMSSection promos={promos} onCreatePromo={handleCreatePromo} onDeletePromo={handleDeletePromo} />;
  }

  if (activeTab === 'analytics') {
    return <AnalyticsSection />;
  }

  if (activeTab === 'broadcasts') {
    return <BroadcastsSection broadcasts={broadcasts} onSendBroadcast={handleSendBroadcast} />;
  }

  // DEFAULT MAIN DASHBOARD VIEW
  const pendingApprovalsCount = turfs.filter(t => t.status === 'pending').length;
  const pendingRefundsCount = bookings.filter(b => b.status === 'refund_pending').length;
  const openDisputesCount = disputes.filter(d => d.status !== 'resolved' && d.status !== 'dismissed').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Hero Welcome Banner */}
      <div className="bg-[#FAF9F6] border border-[#e4e2e1] rounded-2xl p-6 sm:p-8 shadow-xs relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#336942] text-white font-bold text-[10px] uppercase tracking-wider rounded-full shadow-xs">
              Kinetic Meadow Platform Staff
            </span>
            <span className="text-xs text-[#296483] font-bold flex items-center gap-1">
              <Sparkles size={12} /> Live Operation Portal
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1b1c1c]">
            Operational Control Center
          </h2>
          <p className="text-xs text-[#414941] mt-1 max-w-xl leading-relaxed font-sans">
            Real-time management for sports venues, match reservations, commission payouts, user verification, and broadcast communication.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('broadcasts')}
              className="px-4 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Radio size={15} /> Send Broadcast
            </button>
          )}
        </div>
      </div>

      {/* METRICS BENTO GRID (Requested Metrics: Bookings, Revenue, Commission, Active Turfs, Active Users) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Metric 1: Total Bookings */}
        <div className="bg-white rounded-2xl p-5 border border-[#e4e2e1] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#414941] uppercase tracking-wider">Total Bookings</span>
              <div className="p-2 bg-[#E5F4FD] text-[#296483] rounded-xl">
                <Calendar size={18} />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b1c1c]">1,482</h3>
          </div>
          <p className="text-[10px] text-[#336942] font-bold mt-3 flex items-center gap-1">
            <TrendingUp size={12} /> +18.4% this month
          </p>
        </div>

        {/* Metric 2: Gross Revenue */}
        <div className="bg-white rounded-2xl p-5 border border-[#e4e2e1] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#414941] uppercase tracking-wider">Platform Revenue</span>
              <div className="p-2 bg-[#336942]/10 text-[#336942] rounded-xl">
                <DollarSign size={18} />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#336942]">$42,910</h3>
          </div>
          <p className="text-[10px] text-[#336942] font-bold mt-3 flex items-center gap-1">
            <TrendingUp size={12} /> +12.1% Gross Volume
          </p>
        </div>

        {/* Metric 3: Commission Earned */}
        <div className="bg-white rounded-2xl p-5 border border-[#e4e2e1] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#414941] uppercase tracking-wider">Commission Earned</span>
              <div className="p-2 bg-[#296483]/10 text-[#296483] rounded-xl">
                <TrendingUp size={18} />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#296483]">$6,436</h3>
          </div>
          <p className="text-[10px] text-[#414941] font-bold mt-3">
            {globalCommissionRate}% Avg Rate Enforced
          </p>
        </div>

        {/* Metric 4: Active Turfs */}
        <div className="bg-white rounded-2xl p-5 border border-[#e4e2e1] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#414941] uppercase tracking-wider">Active Turfs</span>
              <div className="p-2 bg-[#c5a059]/10 text-[#c5a059] rounded-xl">
                <Building2 size={18} />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b1c1c]">284</h3>
          </div>
          <p className="text-[10px] text-[#336942] font-bold mt-3">
            {pendingApprovalsCount} Listing(s) Pending Review
          </p>
        </div>

        {/* Metric 5: Active Users */}
        <div className="bg-white rounded-2xl p-5 border border-[#e4e2e1] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold text-[#414941] uppercase tracking-wider">Active Users</span>
              <div className="p-2 bg-[#9e4225]/10 text-[#9e4225] rounded-xl">
                <Users size={18} />
              </div>
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1b1c1c]">12,504</h3>
          </div>
          <p className="text-[10px] text-[#336942] font-bold mt-3 flex items-center gap-1">
            <ShieldCheck size={12} /> 94.2% Verified Accounts
          </p>
        </div>

      </div>

      {/* PENDING ACTIONS WARNING STRIP */}
      {(pendingApprovalsCount > 0 || pendingRefundsCount > 0 || openDisputesCount > 0) && (
        <div className="bg-[#FAF9F6] border border-[#9e4225]/30 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#9e4225]/10 text-[#9e4225] rounded-xl shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#1b1c1c]">
                Immediate Operational Actions Required
              </h4>
              <p className="text-xs text-[#414941] mt-0.5">
                {pendingApprovalsCount} Turf approval(s), {pendingRefundsCount} Refund request(s), and {openDisputesCount} Complaint dispute ticket(s) awaiting staff review.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onNavigateTab && (
              <>
                {pendingApprovalsCount > 0 && (
                  <button 
                    onClick={() => onNavigateTab('approvals')}
                    className="px-3.5 py-1.5 bg-[#336942] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    Review Turfs ({pendingApprovalsCount})
                  </button>
                )}
                {openDisputesCount > 0 && (
                  <button 
                    onClick={() => onNavigateTab('disputes')}
                    className="px-3.5 py-1.5 bg-[#9e4225] text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer"
                  >
                    View Disputes ({openDisputesCount})
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* RECENT SUBMISSIONS & ACTIVITY FEED */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pending Turf Approvals Preview Card */}
        <div className="bg-white rounded-2xl border border-[#e4e2e1] shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[#e4e2e1] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                  New Turf Submissions
                </h3>
                <p className="text-xs text-[#414941]">Pending manager verification and venue audit.</p>
              </div>
              {onNavigateTab && (
                <button 
                  onClick={() => onNavigateTab('approvals')}
                  className="text-xs font-bold text-[#336942] hover:underline cursor-pointer"
                >
                  View All ({turfs.filter(t => t.status === 'pending').length})
                </button>
              )}
            </div>

            <div className="space-y-3">
              {turfs.filter(t => t.status === 'pending').slice(0, 3).map((t) => (
                <div key={t.id} className="p-3.5 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img 
                      src={t.photos[0]} 
                      alt={t.name}
                      className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#e4e2e1]" 
                    />
                    <div>
                      <p className="font-bold text-xs text-[#1b1c1c]">{t.name}</p>
                      <p className="text-[10px] text-[#414941]">{t.location} • {t.ownerName}</p>
                      <span className="text-[10px] text-[#336942] font-bold">${t.hourlyRate}/hr</span>
                    </div>
                  </div>

                  <div className="flex gap-1">
                    <button
                      onClick={() => handleApproveTurf(t.id)}
                      className="px-2.5 py-1 bg-[#336942] text-white text-[11px] font-bold rounded-lg cursor-pointer"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Dispute Tickets Preview Card */}
        <div className="bg-white rounded-2xl border border-[#e4e2e1] shadow-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[#e4e2e1] pb-3">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                  Active Dispute Tickets
                </h3>
                <p className="text-xs text-[#414941]">Player complaints and double booking claims.</p>
              </div>
              {onNavigateTab && (
                <button 
                  onClick={() => onNavigateTab('disputes')}
                  className="text-xs font-bold text-[#9e4225] hover:underline cursor-pointer"
                >
                  Resolution Panel
                </button>
              )}
            </div>

            <div className="space-y-3">
              {disputes.map((d) => (
                <div key={d.id} className="p-3.5 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1] flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-[#1b1c1c]">#{d.bookingCode}</span>
                      <span className="px-2 py-0.5 bg-[#9e4225]/10 text-[#9e4225] text-[9px] font-bold rounded-full uppercase">
                        {d.priority}
                      </span>
                    </div>
                    <p className="text-xs text-[#414941] mt-0.5">{d.category} at <strong className="text-[#1b1c1c]">{d.turfName}</strong></p>
                  </div>

                  {onNavigateTab && (
                    <button
                      onClick={() => onNavigateTab('disputes')}
                      className="px-2.5 py-1 bg-white border border-[#e4e2e1] text-[#1b1c1c] text-[11px] font-bold rounded-lg hover:border-[#336942] cursor-pointer"
                    >
                      Inspect
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
