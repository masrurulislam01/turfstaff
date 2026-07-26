import React, { useState, useEffect } from 'react';
import { 
  db, 
  doc, 
  onSnapshot, 
  setDoc, 
  addDoc, 
  collection 
} from '../firebase';
import { CompanyMetrics, MetricHistoryPoint, StaffRole } from '../types';
import { useAuth } from '../context/AuthContext';
import { RoleBadge } from './RoleBadge';
import { 
  Crown, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Zap, 
  BarChart3, 
  Edit3, 
  Sparkles, 
  Target, 
  Send, 
  CheckCircle2,
  X
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export const FounderDashboard: React.FC = () => {
  const { staffUser, logActivity } = useAuth();

  const [metrics, setMetrics] = useState<CompanyMetrics>({
    mrr: 142000,
    arr: 1704000,
    activeUsers: 84200,
    burnRate: 45000,
    runwayMonths: 24,
    valuation: '$28M',
    growthRate: 24.5,
  });

  const [editing, setEditing] = useState(false);
  const [formMrr, setFormMrr] = useState(metrics.mrr);
  const [formUsers, setFormUsers] = useState(metrics.activeUsers);
  const [formBurn, setFormBurn] = useState(metrics.burnRate);
  const [formRunway, setFormRunway] = useState(metrics.runwayMonths);

  // Announcement state
  const [announcementTitle, setAnnouncementTitle] = useState('');
  const [announcementContent, setAnnouncementContent] = useState('');
  const [announcementTarget, setAnnouncementTarget] = useState<'all' | 'admin' | 'founder' | 'cto'>('all');
  const [announcementSent, setAnnouncementSent] = useState(false);

  // Historic growth chart data
  const historyData: MetricHistoryPoint[] = [
    { month: 'Jan', mrr: 88000, users: 52000, costs: 38000 },
    { month: 'Feb', mrr: 96000, users: 58000, costs: 40000 },
    { month: 'Mar', mrr: 108000, users: 64000, costs: 41000 },
    { month: 'Apr', mrr: 119000, users: 71000, costs: 42000 },
    { month: 'May', mrr: 130000, users: 78000, costs: 44000 },
    { month: 'Jun', mrr: 142000, users: 84200, costs: 45000 },
  ];

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'companyMetrics', 'current'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as CompanyMetrics;
        setMetrics(data);
        setFormMrr(data.mrr);
        setFormUsers(data.activeUsers);
        setFormBurn(data.burnRate);
        setFormRunway(data.runwayMonths);
      }
    });

    return () => unsub();
  }, []);

  const handleSaveMetrics = async () => {
    try {
      const updated: CompanyMetrics = {
        ...metrics,
        mrr: Number(formMrr),
        arr: Number(formMrr) * 12,
        activeUsers: Number(formUsers),
        burnRate: Number(formBurn),
        runwayMonths: Number(formRunway),
        updatedAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'companyMetrics', 'current'), updated);
      await logActivity('Executive Financial Update', 'Executive', `Updated MRR to $${formMrr.toLocaleString()} and Active Users to ${formUsers.toLocaleString()}`);
      setEditing(false);
    } catch (err) {
      console.error('Failed to save metrics:', err);
    }
  };

  const handlePostAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementTitle || !announcementContent) return;

    try {
      await addDoc(collection(db, 'announcements'), {
        title: announcementTitle,
        content: announcementContent,
        authorName: staffUser?.displayName || 'Sarah Vance (Founder)',
        authorRole: 'founder' as StaffRole,
        targetRole: announcementTarget,
        priority: 'high',
        createdAt: new Date().toISOString()
      });

      await logActivity('Executive Announcement', 'Executive', `Published update: "${announcementTitle}" to ${announcementTarget}`);
      setAnnouncementTitle('');
      setAnnouncementContent('');
      setAnnouncementSent(true);
      setTimeout(() => setAnnouncementSent(false), 3000);
    } catch (err) {
      console.error('Failed to post announcement:', err);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 bg-[#FAF9F6] border border-[#e4e2e1] rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#336942] text-white font-bold text-[10px] uppercase tracking-wider rounded-full shadow-xs">
              Founder & Executive Portal
            </span>
            <span className="text-xs text-[#296483] font-bold flex items-center gap-1">
              <Crown size={14} /> Executive Strategy
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1b1c1c]">
            Founder & CEO Suite
          </h2>
          <p className="text-xs text-[#414941] mt-1 max-w-xl leading-relaxed">
            Real-time financial performance, valuation metrics, strategic roadmap OKRs, and executive team communication stream.
          </p>
        </div>

        <button
          onClick={() => setEditing(true)}
          className="px-5 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start md:self-auto"
        >
          <Edit3 size={15} /> Update KPIs in Firestore
        </button>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* MRR Card */}
        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Monthly Recurring (MRR)</span>
            <div className="p-2 rounded-xl bg-[#336942]/10 text-[#336942]">
              <DollarSign size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">
            ${metrics.mrr.toLocaleString()}
          </p>
          <div className="flex items-center gap-1 text-[10px] font-bold text-[#336942] mt-1">
            <TrendingUp size={12} />
            <span>+{metrics.growthRate}% MoM Growth</span>
          </div>
        </div>

        {/* ARR Card */}
        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Annual Run Rate (ARR)</span>
            <div className="p-2 rounded-xl bg-[#296483]/10 text-[#296483]">
              <BarChart3 size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">
            ${(metrics.mrr * 12).toLocaleString()}
          </p>
          <p className="text-[10px] text-[#414941] mt-1 font-semibold">Series B Target Objective</p>
        </div>

        {/* Active Users */}
        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Active Monthly Users</span>
            <div className="p-2 rounded-xl bg-[#9e4225]/10 text-[#9e4225]">
              <Users size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">
            {metrics.activeUsers.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#9e4225] font-bold mt-1">Organic Retention 88%</p>
        </div>

        {/* Runway */}
        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Cash Runway</span>
            <div className="p-2 rounded-xl bg-[#c5a059]/10 text-[#c5a059]">
              <Zap size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">
            {metrics.runwayMonths} Months
          </p>
          <p className="text-[10px] text-[#414941] mt-1 font-semibold">Burn Rate: ${metrics.burnRate.toLocaleString()}/mo</p>
        </div>

      </div>

      {/* Visual Analytics Chart Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Trajectory Chart */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#e4e2e1] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c] flex items-center gap-2">
                <TrendingUp size={18} className="text-[#336942]" />
                Monthly Revenue Growth Trajectory
              </h3>
              <p className="text-xs text-[#414941]">
                Monthly recurring revenue (MRR) vs operational expenditure ($USD).
              </p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFounderMrr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#336942" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#336942" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e2e1" opacity={0.8} />
                <XAxis dataKey="month" tick={{ fill: '#414941', fontSize: 11 }} axisLine={false} />
                <YAxis tick={{ fill: '#414941', fontSize: 11 }} axisLine={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    borderColor: '#e4e2e1', 
                    borderRadius: '12px',
                    color: '#1b1c1c',
                    fontSize: '12px'
                  }} 
                />
                <Area type="monotone" dataKey="mrr" name="MRR ($)" stroke="#336942" strokeWidth={3} fillOpacity={1} fill="url(#colorFounderMrr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Q3 Strategic Objectives */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e4e2e1] p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-[#336942]/10 text-[#336942] rounded-xl">
                <Target size={18} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                  Strategic OKRs
                </h3>
                <p className="text-xs text-[#414941]">Q3 Executive Milestones</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
                <div className="flex items-center justify-between text-xs font-bold text-[#1b1c1c] mb-1">
                  <span>Reach $2.0M ARR</span>
                  <span className="text-[#336942]">85%</span>
                </div>
                <div className="w-full bg-[#FAF9F6] h-2 rounded-full overflow-hidden border border-[#e4e2e1]">
                  <div className="bg-[#336942] h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
                <div className="flex items-center justify-between text-xs font-bold text-[#1b1c1c] mb-1">
                  <span>Expand Enterprise Sales</span>
                  <span className="text-[#296483]">62%</span>
                </div>
                <div className="w-full bg-[#FAF9F6] h-2 rounded-full overflow-hidden border border-[#e4e2e1]">
                  <div className="bg-[#296483] h-full rounded-full" style={{ width: '62%' }}></div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
                <div className="flex items-center justify-between text-xs font-bold text-[#1b1c1c] mb-1">
                  <span>Series B Pitch Deck</span>
                  <span className="text-[#9e4225]">90%</span>
                </div>
                <div className="w-full bg-[#FAF9F6] h-2 rounded-full overflow-hidden border border-[#e4e2e1]">
                  <div className="bg-[#9e4225] h-full rounded-full" style={{ width: '90%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#e4e2e1] text-xs text-[#414941] flex items-center justify-between">
            <span>Valuation Milestone: <strong>{metrics.valuation}</strong></span>
            <span className="text-[#336942] font-bold">Series B Prep</span>
          </div>
        </div>

      </div>

      {/* Broadcast Founder Announcement Section */}
      <div className="bg-white rounded-2xl border border-[#e4e2e1] p-6 shadow-sm">
        <div className="mb-4">
          <h3 className="font-serif text-lg font-bold text-[#1b1c1c] flex items-center gap-2">
            <Sparkles size={18} className="text-[#336942]" />
            Publish Executive Briefing to Staff
          </h3>
          <p className="text-xs text-[#414941]">
            Post an official announcement to the team or targeted role groups. Stores in Firestore in real-time.
          </p>
        </div>

        {announcementSent && (
          <div className="mb-4 p-3 rounded-xl bg-[#5A9A67]/15 border border-[#5A9A67]/30 text-[#336942] text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 size={16} /> Briefing broadcasted successfully!
          </div>
        )}

        <form onSubmit={handlePostAnnouncement} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                Briefing Title *
              </label>
              <input
                type="text"
                required
                value={announcementTitle}
                onChange={(e) => setAnnouncementTitle(e.target.value)}
                placeholder="e.g. Q3 Growth Milestones Achieved & Expansion"
                className="w-full px-4 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none focus:ring-2 focus:ring-[#336942]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                Target Group
              </label>
              <select
                value={announcementTarget}
                onChange={(e) => setAnnouncementTarget(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none"
              >
                <option value="all">All Staff Members</option>
                <option value="admin">Admins Only</option>
                <option value="cto">CTO & Engineering</option>
                <option value="founder">Executive Team</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
              Briefing Content *
            </label>
            <textarea
              required
              rows={3}
              value={announcementContent}
              onChange={(e) => setAnnouncementContent(e.target.value)}
              placeholder="Write executive briefing message..."
              className="w-full px-4 py-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Send size={14} />
            <span>Publish Executive Briefing</span>
          </button>
        </form>
      </div>

      {/* Edit Metrics Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white border border-[#e4e2e1] rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-[#e4e2e1] pb-3">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                Update Financial KPIs in Firestore
              </h3>
              <button onClick={() => setEditing(false)} className="p-1 text-[#414941]">
                <X size={18} />
              </button>
            </div>
            
            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#414941] mb-1 uppercase font-bold text-[10px]">Monthly Revenue (MRR in $)</label>
                <input
                  type="number"
                  value={formMrr}
                  onChange={(e) => setFormMrr(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-[#414941] mb-1 uppercase font-bold text-[10px]">Active Monthly Users</label>
                <input
                  type="number"
                  value={formUsers}
                  onChange={(e) => setFormUsers(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-[#414941] mb-1 uppercase font-bold text-[10px]">Monthly Burn Rate ($)</label>
                <input
                  type="number"
                  value={formBurn}
                  onChange={(e) => setFormBurn(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] font-bold outline-none"
                />
              </div>

              <div>
                <label className="block text-[#414941] mb-1 uppercase font-bold text-[10px]">Runway (Months)</label>
                <input
                  type="number"
                  value={formRunway}
                  onChange={(e) => setFormRunway(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] font-bold outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEditing(false)}
                className="px-4 py-2 rounded-xl bg-white text-[#414941] font-bold text-xs border border-[#e4e2e1]"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveMetrics}
                className="px-5 py-2 rounded-xl bg-[#336942] text-white font-bold text-xs shadow-xs"
              >
                Save to Firestore
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
