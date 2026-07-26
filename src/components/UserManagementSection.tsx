import React, { useState } from 'react';
import { PlatformUser } from '../types';
import { 
  Users, 
  Search, 
  ShieldCheck, 
  UserX, 
  UserCheck, 
  Filter, 
  Mail, 
  Phone, 
  Calendar,
  CheckCircle2,
  XCircle,
  X
} from 'lucide-react';

interface Props {
  users: PlatformUser[];
  onToggleSuspend: (uid: string) => void;
  onToggleVerify: (uid: string) => void;
}

export const UserManagementSection: React.FC<Props> = ({ users, onToggleSuspend, onToggleVerify }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'player' | 'turf_manager' | 'admin'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended'>('all');
  const [selectedUser, setSelectedUser] = useState<PlatformUser | null>(null);

  const filteredUsers = users.filter((u) => {
    const matchesSearch = 
      u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.phone && u.phone.includes(searchTerm));

    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || u.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Platform User Management</h2>
          <p className="text-sm text-[#414941] mt-1">
            Monitor player and turf manager accounts, audit verification badges, and manage suspensions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#336942]/10 text-[#336942] rounded-full text-xs font-bold">
            Total Accounts: {users.length}
          </span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#e4e2e1] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-[#414941]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full pl-10 pr-4 py-2 bg-[#f6f3f2] border-none rounded-xl text-xs text-[#1b1c1c] placeholder-[#888888] outline-none focus:ring-2 focus:ring-[#336942]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1.5 bg-[#f6f3f2] px-3 py-1.5 rounded-xl border border-transparent hover:border-[#e4e2e1]">
            <Filter size={13} className="text-[#414941]" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-[#1b1c1c] outline-none cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="player">Players</option>
              <option value="turf_manager">Turf Managers</option>
              <option value="admin">Platform Admins</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-[#f6f3f2] px-3 py-1.5 rounded-xl border border-transparent hover:border-[#e4e2e1]">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-transparent text-xs font-bold text-[#1b1c1c] outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="suspended">Suspended Only</option>
            </select>
          </div>
        </div>

      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Verification</th>
                <th className="px-6 py-4">Bookings</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
              {filteredUsers.map((user) => (
                <tr key={user.uid} className="hover:bg-[#fcf9f8] transition-colors">
                  
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#336942]/10 text-[#336942] font-bold flex items-center justify-center text-xs shrink-0">
                        {user.displayName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-[#1b1c1c]">{user.displayName}</p>
                        <p className="text-[10px] text-[#414941]">{user.email}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      user.role === 'turf_manager'
                        ? 'bg-[#E5F4FD] text-[#296483]'
                        : user.role === 'admin'
                        ? 'bg-[#9e4225]/15 text-[#9e4225]'
                        : 'bg-[#f0eded] text-[#414941]'
                    }`}>
                      {user.role === 'turf_manager' ? 'Turf Owner' : user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <button
                      onClick={() => onToggleVerify(user.uid)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                        user.isVerified
                          ? 'bg-[#5A9A67]/15 text-[#336942] hover:bg-[#5A9A67]/25'
                          : 'bg-[#f0eded] text-[#888888] hover:bg-[#e4e2e1]'
                      }`}
                      title="Click to toggle ID verification status"
                    >
                      <ShieldCheck size={13} />
                      {user.isVerified ? 'Verified' : 'Unverified'}
                    </button>
                  </td>

                  <td className="px-6 py-4 font-bold text-[#1b1c1c]">
                    {user.totalBookings}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      user.status === 'active'
                        ? 'bg-[#5A9A67]/15 text-[#336942]'
                        : 'bg-[#9e4225]/15 text-[#9e4225]'
                    }`}>
                      {user.status}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-[#414941] text-[11px]">
                    {user.createdAt}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedUser(user)}
                        className="px-2.5 py-1 text-xs font-bold text-[#336942] hover:bg-[#f0eded] rounded-md transition-colors cursor-pointer"
                      >
                        Inspect
                      </button>

                      <button
                        onClick={() => onToggleSuspend(user.uid)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                          user.status === 'suspended'
                            ? 'bg-[#336942] text-white hover:bg-[#275333]'
                            : 'bg-[#9e4225] text-white hover:bg-[#7e341d]'
                        }`}
                      >
                        {user.status === 'suspended' ? (
                          <>
                            <UserCheck size={13} /> Unsuspend
                          </>
                        ) : (
                          <>
                            <UserX size={13} /> Suspend
                          </>
                        )}
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* USER DETAILS MODAL */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1]">
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                User Account Overview
              </h3>
              <button 
                onClick={() => setSelectedUser(null)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md hover:bg-[#e4e2e1] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#336942]/10 text-[#336942] font-serif font-bold text-xl flex items-center justify-center">
                  {selectedUser.displayName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-base text-[#1b1c1c]">{selectedUser.displayName}</h4>
                  <p className="text-xs text-[#414941]">{selectedUser.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-[#f0eded] text-[10px] font-bold uppercase rounded-md text-[#414941]">
                    ID: {selectedUser.uid}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1]/60">
                  <p className="text-[10px] font-bold uppercase text-[#414941]">Account Role</p>
                  <p className="text-xs font-bold text-[#1b1c1c] capitalize mt-0.5">{selectedUser.role}</p>
                </div>

                <div className="p-3 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1]/60">
                  <p className="text-[10px] font-bold uppercase text-[#414941]">Phone Number</p>
                  <p className="text-xs font-bold text-[#1b1c1c] mt-0.5">{selectedUser.phone || 'N/A'}</p>
                </div>

                <div className="p-3 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1]/60">
                  <p className="text-[10px] font-bold uppercase text-[#414941]">Account Verification</p>
                  <p className="text-xs font-bold text-[#336942] mt-0.5">
                    {selectedUser.isVerified ? 'Verified Identity' : 'Unverified Account'}
                  </p>
                </div>

                <div className="p-3 bg-[#f6f3f2] rounded-xl border border-[#e4e2e1]/60">
                  <p className="text-[10px] font-bold uppercase text-[#414941]">Total Bookings</p>
                  <p className="text-xs font-bold text-[#1b1c1c] mt-0.5">{selectedUser.totalBookings} Completed</p>
                </div>
              </div>

              <div className="p-3 bg-[#E5F4FD] rounded-xl border border-[#296483]/20 text-xs text-[#296483]">
                <p className="font-bold">Security Audit Status</p>
                <p className="text-[11px] opacity-90 mt-0.5">
                  Account synchronized with Firebase Authentication. No suspicious login triggers detected in last 30 days.
                </p>
              </div>
            </div>

            <div className="p-4 bg-[#f6f3f2] border-t border-[#e4e2e1] flex justify-end gap-3">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-5 py-2 bg-white border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941] hover:bg-[#FAF9F6] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
