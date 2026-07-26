import React, { useState } from 'react';
import { PayoutRecord } from '../types';
import { 
  DollarSign, 
  Landmark, 
  Sliders, 
  CheckCircle2, 
  Clock, 
  Send, 
  Building2, 
  TrendingUp,
  Percent,
  Check
} from 'lucide-react';

interface Props {
  payouts: PayoutRecord[];
  globalCommissionRate: number;
  onUpdateCommissionRate: (rate: number) => void;
  onMarkPaid: (id: string) => void;
  onBulkPayout: () => void;
}

export const PayoutsCommissionSection: React.FC<Props> = ({
  payouts,
  globalCommissionRate,
  onUpdateCommissionRate,
  onMarkPaid,
  onBulkPayout
}) => {
  const [rateSlider, setRateSlider] = useState(globalCommissionRate);
  const [customRates, setCustomRates] = useState([
    { turfName: 'Vanguard Sports Complex (VIP)', rate: 5.0 },
    { turfName: 'Evergreen Arena XL', rate: 8.0 },
    { turfName: 'The Cage Streetball', rate: 10.0 }
  ]);

  const totalOutstanding = payouts.reduce((acc, p) => p.status === 'pending' ? acc + p.balance : acc, 0);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Payouts & Commission Management</h2>
          <p className="text-sm text-[#414941] mt-1">
            Configure platform commission rules, track earnings, and execute settlements for turf owners.
          </p>
        </div>

        <button
          onClick={onBulkPayout}
          className="px-5 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Send size={15} /> Initiate Bulk Payout
        </button>
      </div>

      {/* Bento Grid Top Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Card 1: Total Commission Stats */}
        <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-[#336942]/10 rounded-xl text-[#336942]">
                <TrendingUp size={20} />
              </div>
              <span className="text-[10px] font-bold text-[#336942] bg-[#5A9A67]/15 px-2.5 py-1 rounded-full flex items-center gap-1">
                +14.2% vs last month
              </span>
            </div>
            <p className="text-[11px] font-bold text-[#414941] uppercase tracking-wider">
              Total Commission Earned
            </p>
            <h3 className="font-serif text-3xl font-bold text-[#336942] mt-1">
              $18,420.50
            </h3>
          </div>

          <div className="mt-4 pt-4 border-t border-[#e4e2e1]">
            <div className="w-full bg-[#f0eded] h-2 rounded-full overflow-hidden">
              <div className="bg-[#336942] h-full w-4/5 rounded-full"></div>
            </div>
            <p className="text-[11px] text-[#414941] mt-1.5 font-medium">
              80% of $23k Monthly Target
            </p>
          </div>
        </div>

        {/* Card 2: Total Outstanding Payouts */}
        <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-3">
              <div className="p-2 bg-[#9e4225]/10 rounded-xl text-[#9e4225]">
                <Landmark size={20} />
              </div>
              <span className="text-[10px] font-bold text-[#9e4225] bg-[#9e4225]/10 px-2.5 py-1 rounded-full">
                {payouts.filter(p => p.status === 'pending').length} Owners Pending
              </span>
            </div>
            <p className="text-[11px] font-bold text-[#414941] uppercase tracking-wider">
              Outstanding Turf Settlements
            </p>
            <h3 className="font-serif text-3xl font-bold text-[#1b1c1c] mt-1">
              ${totalOutstanding.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h3>
          </div>

          <p className="text-xs text-[#414941] mt-4 pt-4 border-t border-[#e4e2e1]">
            Owners automatically qualify for payout upon reaching $500 threshold.
          </p>
        </div>

        {/* Card 3: Global Commission Settings */}
        <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-xs text-[#1b1c1c] flex items-center gap-1.5">
                <Sliders size={16} className="text-[#336942]" /> Global Commission Rate
              </span>
              <span className="font-serif font-bold text-lg text-[#336942]">{rateSlider}%</span>
            </div>

            <p className="text-[11px] text-[#414941] mb-3">
              Adjust default commission fee deducted from all turf match bookings.
            </p>

            <div className="space-y-2">
              <input 
                type="range"
                min="0"
                max="25"
                step="0.5"
                value={rateSlider}
                onChange={(e) => setRateSlider(Number(e.target.value))}
                className="w-full accent-[#336942] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#888888] font-bold">
                <span>0% (Free)</span>
                <span>12.5%</span>
                <span>25% (Max)</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onUpdateCommissionRate(rateSlider)}
            className="w-full mt-4 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1"
          >
            <Check size={14} /> Apply Global Rate
          </button>
        </div>

      </div>

      {/* Payout Queue Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
        <div className="p-5 border-b border-[#e4e2e1] bg-[#fcf9f8] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">Turf Owner Settlement Queue</h3>
            <p className="text-xs text-[#414941]">Payout balances available for bank & MFS disbursement.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                <th className="px-6 py-4">Owner & Facility</th>
                <th className="px-6 py-4">Current Balance</th>
                <th className="px-6 py-4">Payment Details</th>
                <th className="px-6 py-4">Last Payout</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
              {payouts.map((p) => (
                <tr key={p.id} className="hover:bg-[#fcf9f8] transition-colors">
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#336942]/10 text-[#336942] font-bold flex items-center justify-center text-xs shrink-0">
                        {p.ownerName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-[#1b1c1c]">{p.ownerName}</p>
                        <p className="text-[10px] text-[#414941]">{p.turfName}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 font-bold text-base text-[#336942]">
                    ${p.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  <td className="px-6 py-4">
                    <p className="font-bold text-[#1b1c1c]">{p.mfsDetails}</p>
                    <p className="text-[10px] text-[#414941]">{p.accountType}</p>
                  </td>

                  <td className="px-6 py-4 text-[#414941] text-[11px]">
                    {p.lastPayoutDate}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      p.status === 'paid'
                        ? 'bg-[#5A9A67]/15 text-[#336942]'
                        : 'bg-[#9e4225]/15 text-[#9e4225]'
                    }`}>
                      {p.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    {p.status === 'pending' ? (
                      <button
                        onClick={() => onMarkPaid(p.id)}
                        className="px-4 py-2 bg-[#336942] hover:bg-[#275333] text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5 ml-auto"
                      >
                        <CheckCircle2 size={13} /> Mark as Paid
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[#336942] inline-flex items-center gap-1">
                        <CheckCircle2 size={14} /> Dispersed
                      </span>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Turf Commission Rates */}
      <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm">
        <h3 className="font-serif text-lg font-bold text-[#1b1c1c] mb-1">
          Turf-Specific Custom Commission Rates
        </h3>
        <p className="text-xs text-[#414941] mb-4">
          Override default global rate for key partner facilities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {customRates.map((c, i) => (
            <div key={i} className="p-4 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1] flex items-center justify-between">
              <div>
                <p className="font-bold text-xs text-[#1b1c1c]">{c.turfName}</p>
                <p className="text-[10px] text-[#414941]">Negotiated Partner Rate</p>
              </div>
              <span className="font-serif font-bold text-lg text-[#336942]">{c.rate}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
