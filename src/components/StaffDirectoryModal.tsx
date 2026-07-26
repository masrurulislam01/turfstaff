import React, { useState, useEffect } from 'react';
import { db, collection, onSnapshot } from '../firebase';
import { StaffUser } from '../types';
import { RoleBadge } from './RoleBadge';
import { Users, X, Search } from 'lucide-react';

interface StaffDirectoryModalProps {
  onClose: () => void;
}

export const StaffDirectoryModal: React.FC<StaffDirectoryModalProps> = ({ onClose }) => {
  const [users, setUsers] = useState<StaffUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'users'), (snapshot) => {
      const list: StaffUser[] = [];
      snapshot.forEach((d) => {
        list.push({ uid: d.id, ...d.data() } as StaffUser);
      });
      setUsers(list);
    });

    return () => unsub();
  }, []);

  const filtered = users.filter((u) => 
    u.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#121212] border border-[#262626] rounded-xs shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#262626] flex items-center justify-between bg-[#080808]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#c5a059]/10 text-[#c5a059] rounded-xs border border-[#c5a059]/20">
              <Users size={20} />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                Company Staff Directory
              </h3>
              <p className="text-xs text-[#888888]">
                Active staff personnel across Admin, Founder, and CTO engineering roles
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[#888888] hover:text-white rounded-xs"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 bg-[#080808] border-b border-[#262626]">
          <div className="relative">
            <Search size={14} className="absolute left-3.5 top-3 text-[#888888]" />
            <input
              type="text"
              placeholder="Filter staff by name, email, or job title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xs bg-[#000000] border border-[#262626] text-xs text-white focus:border-[#c5a059] outline-none"
            />
          </div>
        </div>

        {/* List */}
        <div className="p-6 space-y-3 overflow-y-auto">
          {filtered.map((u) => (
            <div 
              key={u.uid}
              className="p-4 rounded-xs bg-[#080808] border border-[#262626] flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xs bg-[#1a1a1a] border border-[#262626] text-[#c5a059] font-bold flex items-center justify-center text-sm font-serif shadow-sm">
                  {u.displayName ? u.displayName.charAt(0).toUpperCase() : 'S'}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-white">{u.displayName}</p>
                    <RoleBadge role={u.role} size="sm" />
                  </div>
                  <p className="text-xs text-[#888888] mt-0.5">{u.email}</p>
                </div>
              </div>

              <div className="text-right text-xs">
                <p className="font-semibold text-slate-200">{u.title || 'Staff Member'}</p>
                <p className="text-[11px] text-[#888888]">{u.department || 'Operations'}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080808] border-t border-[#262626] text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#c5a059] text-black hover:bg-[#d4af37] rounded-xs font-bold text-xs uppercase tracking-wider"
          >
            Close Directory
          </button>
        </div>

      </div>
    </div>
  );
};
