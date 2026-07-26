import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { RoleBadge } from './RoleBadge';
import { 
  LogOut, 
  ChevronDown, 
  Bell, 
  Users,
  Sparkles,
  Search,
  Radio,
  Building2
} from 'lucide-react';
import { StaffRole } from '../types';

interface NavbarProps {
  onOpenAnnouncements: () => void;
  onOpenDirectory: () => void;
  onOpenBroadcastModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onOpenAnnouncements, 
  onOpenDirectory,
  onOpenBroadcastModal
}) => {
  const { staffUser, activeRole, switchRole, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const roles: StaffRole[] = ['admin', 'founder', 'cto'];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#e4e2e1] px-4 lg:px-8 py-3 transition-all shadow-xs">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        
        {/* Brand & Search Bar */}
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#336942] text-white font-serif font-bold flex items-center justify-center text-lg shadow-xs">
              K
            </div>
            <div className="hidden sm:block">
              <h1 className="font-serif text-base font-bold text-[#1b1c1c] leading-tight">
                Kinetic Meadow
              </h1>
              <p className="text-[10px] text-[#336942] font-bold uppercase tracking-wider">
                Admin Control Center
              </p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative hidden md:block max-w-xs w-full ml-2">
            <Search size={14} className="absolute left-3 top-2.5 text-[#414941]" />
            <input 
              type="text" 
              placeholder="Search turfs, bookings, users..."
              className="w-full pl-9 pr-4 py-1.5 bg-[#f6f3f2] border border-transparent hover:border-[#e4e2e1] focus:border-[#336942] rounded-xl text-xs text-[#1b1c1c] outline-none transition-all placeholder-[#888888]"
            />
          </div>
        </div>

        {/* Right Section: Role Switcher, Quick Actions, User Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Role View Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#e4e2e1] bg-[#FAF9F6] hover:bg-white text-[#1b1c1c] text-xs font-bold transition-all cursor-pointer"
              title="Switch active role scope"
            >
              <span className="text-[#414941] uppercase text-[10px] font-bold hidden md:inline">Role:</span>
              {activeRole && <RoleBadge role={activeRole} size="sm" />}
              <ChevronDown size={14} className="text-[#414941]" />
            </button>

            {roleMenuOpen && (
              <div 
                className="absolute right-0 mt-2 w-56 bg-white border border-[#e4e2e1] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in duration-150"
                onMouseLeave={() => setRoleMenuOpen(false)}
              >
                <div className="px-3 py-1.5 border-b border-[#e4e2e1]">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#414941]">
                    Switch Staff View Scope
                  </p>
                </div>
                {roles.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      switchRole(r);
                      setRoleMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs text-left hover:bg-[#f6f3f2] transition-colors cursor-pointer ${
                      activeRole === r ? 'font-bold text-[#336942] bg-[#336942]/10' : 'text-[#1b1c1c]'
                    }`}
                  >
                    <RoleBadge role={r} size="sm" />
                    {activeRole === r && <Sparkles size={12} className="text-[#336942]" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Broadcast Trigger */}
          {onOpenBroadcastModal && (
            <button
              onClick={onOpenBroadcastModal}
              className="px-3 py-1.5 rounded-xl bg-[#336942] hover:bg-[#275333] text-white text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
              title="Compose Broadcast"
            >
              <Radio size={14} />
              <span className="hidden sm:inline">Broadcast</span>
            </button>
          )}

          {/* Directory Button */}
          <button
            onClick={onOpenDirectory}
            className="p-2 rounded-xl border border-[#e4e2e1] bg-[#FAF9F6] text-[#414941] hover:text-[#1b1c1c] hover:bg-white transition-colors cursor-pointer"
            title="Staff Directory"
          >
            <Users size={16} />
          </button>

          {/* Announcements Trigger */}
          <button
            onClick={onOpenAnnouncements}
            className="p-2 rounded-xl border border-[#e4e2e1] bg-[#FAF9F6] text-[#414941] hover:text-[#1b1c1c] hover:bg-white transition-colors relative cursor-pointer"
            title="System Announcements"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#9e4225]"></span>
          </button>

          {/* User Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-xl border border-[#e4e2e1] bg-[#FAF9F6] hover:bg-white transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-[#336942]/10 text-[#336942] font-serif font-bold flex items-center justify-center text-xs">
                {staffUser?.displayName ? staffUser.displayName.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="text-left hidden lg:block pr-1">
                <p className="text-xs font-bold text-[#1b1c1c] truncate max-w-[120px]">
                  {staffUser?.displayName || 'Admin Member'}
                </p>
                <p className="text-[10px] text-[#336942] font-bold capitalize truncate max-w-[120px]">
                  {activeRole} Role
                </p>
              </div>
              <ChevronDown size={14} className="text-[#414941]" />
            </button>

            {dropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-64 bg-white border border-[#e4e2e1] rounded-2xl shadow-xl py-2 z-50 animate-in fade-in duration-150"
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="px-4 py-3 border-b border-[#e4e2e1]">
                  <p className="text-xs font-bold text-[#1b1c1c]">
                    {staffUser?.displayName || 'Admin Member'}
                  </p>
                  <p className="text-xs text-[#414941] truncate">{staffUser?.email || 'admin@kineticmeadow.com'}</p>
                  <div className="mt-2 flex items-center justify-between text-[10px] uppercase tracking-wider font-bold">
                    <span className="text-[#414941]">Scope</span>
                    <span className="text-[#336942]">{activeRole}</span>
                  </div>
                </div>

                <div className="p-2">
                  <button
                    onClick={() => {
                      logout();
                      setDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#9e4225] hover:bg-[#9e4225]/10 transition-colors rounded-xl cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
