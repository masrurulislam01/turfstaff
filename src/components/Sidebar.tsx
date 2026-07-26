import React from 'react';
import { 
  Crown, 
  Terminal, 
  Shield, 
  LayoutDashboard,
  CheckCircle2,
  Users,
  Building2,
  Calendar,
  DollarSign,
  AlertTriangle,
  Megaphone,
  BarChart3,
  Radio,
  FileText,
  Settings,
  Lock,
  Sparkles
} from 'lucide-react';
import { StaffRole } from '../types';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  activeRole: StaffRole;
  onRestrictedClick: (requiredRole: StaffRole, pageName: string) => void;
  pendingApprovalsCount?: number;
  openDisputesCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  activeRole,
  onRestrictedClick,
  pendingApprovalsCount = 3,
  openDisputesCount = 2
}) => {
  const isAuthorized = (requiredRole: StaffRole) => {
    if (activeRole === 'cto') return true;
    if (activeRole === 'founder' && (requiredRole === 'founder' || requiredRole === 'admin')) return true;
    return activeRole === requiredRole;
  };

  const adminModules = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'approvals', label: 'Turf Listing Approvals', icon: CheckCircle2, badge: pendingApprovalsCount },
    { id: 'users', label: 'User & Account Audit', icon: Users },
    { id: 'turfs', label: 'Turf Venue Directory', icon: Building2 },
    { id: 'bookings', label: 'Bookings & Refunds', icon: Calendar },
    { id: 'payouts', label: 'Payouts & Commission', icon: DollarSign },
    { id: 'disputes', label: 'Disputes & Disputes', icon: AlertTriangle, badge: openDisputesCount, badgeColor: 'bg-[#9e4225]' },
    { id: 'promo', label: 'Promo & Social CMS', icon: Megaphone },
    { id: 'analytics', label: 'Reports & Export', icon: BarChart3 },
    { id: 'broadcasts', label: 'System Broadcasts', icon: Radio },
  ];

  const executivePortals = [
    { id: 'founder', label: 'Founder Portal', icon: Crown, role: 'founder' as StaffRole },
    { id: 'cto', label: 'CTO Command Center', icon: Terminal, role: 'cto' as StaffRole },
    { id: 'admin', label: 'Admin Access Gate', icon: Shield, role: 'admin' as StaffRole },
  ];

  const systemTools = [
    { id: 'audit', label: 'Audit Trail & Logs', icon: FileText },
    { id: 'settings', label: 'System Configuration', icon: Settings },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 bg-[#FFFFFF] border-r border-[#e4e2e1] p-4 flex flex-col justify-between font-sans min-h-[calc(100vh-64px)]">
      <div className="space-y-6">
        
        {/* Kinetic Meadow Logo Header */}
        <div className="px-2 pb-2 border-b border-[#e4e2e1]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#336942] text-white flex items-center justify-center font-bold font-serif text-sm">
              K
            </div>
            <div>
              <h1 className="font-serif font-bold text-sm text-[#1b1c1c] leading-none">Kinetic Meadow</h1>
              <p className="text-[10px] text-[#336942] font-semibold mt-0.5">Admin Control Center</p>
            </div>
          </div>
        </div>

        {/* Category 1: Platform Operations */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#414941] mb-2 px-2">
            Operational Modules
          </p>
          <div className="space-y-1">
            {adminModules.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#336942] text-white shadow-xs'
                      : 'text-[#414941] hover:text-[#1b1c1c] hover:bg-[#f6f3f2]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} className={isActive ? 'text-white' : 'text-[#336942]'} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                      isActive 
                        ? 'bg-white text-[#336942]' 
                        : item.badgeColor || 'bg-[#336942] text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category 2: Executive Gateways */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#414941] mb-2 px-2">
            Executive Portals
          </p>
          <div className="space-y-1">
            {executivePortals.map((item) => {
              const Icon = item.icon;
              const hasAccess = isAuthorized(item.role);
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (hasAccess) {
                      onSelectTab(item.id);
                    } else {
                      onRestrictedClick(item.role, item.label);
                    }
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer border ${
                    isActive
                      ? 'border-[#336942] bg-[#336942]/10 text-[#336942]'
                      : 'border-transparent text-[#414941] hover:text-[#1b1c1c] hover:bg-[#f6f3f2]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={15} className="text-[#296483]" />
                    <span>{item.label}</span>
                  </div>

                  {!hasAccess && (
                    <Lock size={12} className="text-[#888888]" title="Requires higher privileges" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category 3: System Utilities */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#414941] mb-2 px-2">
            System Config
          </p>
          <div className="space-y-1">
            {systemTools.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#336942] text-white shadow-xs'
                      : 'text-[#414941] hover:text-[#1b1c1c] hover:bg-[#f6f3f2]'
                  }`}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Footer Role Badge */}
      <div className="mt-6 p-3 bg-[#FAF9F6] border border-[#e4e2e1] rounded-xl text-[11px] text-[#414941] space-y-1">
        <div className="flex items-center justify-between font-bold">
          <span>Active Role:</span>
          <span className="uppercase text-[#336942] bg-[#336942]/10 px-2 py-0.5 rounded-md text-[10px]">
            {activeRole}
          </span>
        </div>
        <p className="text-[10px] text-[#888888]">
          Firebase RBAC & Audit Active
        </p>
      </div>
    </aside>
  );
};
