import React from 'react';
import { Lock, ShieldAlert, ArrowRight, X } from 'lucide-react';
import { StaffRole } from '../types';
import { RoleBadge } from './RoleBadge';

interface AccessDeniedProps {
  requiredRole: StaffRole;
  currentRole: StaffRole;
  pageName: string;
  onClose?: () => void;
  onSwitchRole?: (role: StaffRole) => void;
}

export const AccessDeniedModal: React.FC<AccessDeniedProps> = ({
  requiredRole,
  currentRole,
  pageName,
  onClose,
  onSwitchRole,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#121212] border border-[#262626] rounded-xs shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#262626] relative bg-red-950/20">
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#888888] hover:text-white p-1 rounded-xs"
            >
              <X size={18} />
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-950/40 border border-red-800/60 text-red-400 rounded-xs">
              <ShieldAlert size={22} />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                Restricted Access
              </h3>
              <p className="text-xs text-[#888888]">
                Insufficient privileges for {pageName}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            You are currently accessing the portal as a <RoleBadge role={currentRole} size="sm" />.
            This module requires <RoleBadge role={requiredRole} size="sm" /> authorization level.
          </p>

          <div className="p-4 bg-[#080808] rounded-xs border border-[#262626] text-xs text-[#888888] space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-200">
              <Lock size={14} className="text-[#c5a059]" /> Security Protocol
            </div>
            <p className="text-[11px] leading-relaxed">
              Security policy restricts infrastructure level changes, board decks, and root administrative permissions to designated staff roles.
            </p>
          </div>

          {/* Quick role switcher for testing convenience */}
          {onSwitchRole && (
            <div className="pt-2">
              <p className="text-[10px] font-bold text-[#888888] uppercase tracking-widest mb-2">
                Evaluate View as {requiredRole.toUpperCase()}
              </p>
              <button
                onClick={() => onSwitchRole(requiredRole)}
                className="w-full flex items-center justify-between px-4 py-2.5 bg-[#c5a059] text-black hover:bg-[#d4af37] rounded-xs font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                <span>Switch view scope to {requiredRole.toUpperCase()}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080808] border-t border-[#262626] text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#1a1a1a] text-[#888888] hover:text-white rounded-xs font-semibold text-xs border border-[#262626] transition-colors"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
