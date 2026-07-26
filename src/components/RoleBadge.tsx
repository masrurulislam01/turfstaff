import React from 'react';
import { Crown, Terminal, Shield } from 'lucide-react';
import { StaffRole } from '../types';

interface RoleBadgeProps {
  role: StaffRole;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, size = 'md', showLabel = true }) => {
  const getConfig = () => {
    switch (role) {
      case 'founder':
        return {
          label: 'Founder & CEO',
          shortLabel: 'Founder',
          icon: Crown,
          bgColor: 'bg-[rgba(197,160,89,0.1)] text-[#c5a059] border-[#c5a059]/40',
        };
      case 'cto':
        return {
          label: 'Super Admin (CTO)',
          shortLabel: 'CTO',
          icon: Terminal,
          bgColor: 'bg-[rgba(16,185,129,0.1)] text-[#10b981] border-[#10b981]/40',
        };
      case 'admin':
      default:
        return {
          label: 'Admin Operations',
          shortLabel: 'Admin',
          icon: Shield,
          bgColor: 'bg-[rgba(59,130,246,0.1)] text-[#3b82f6] border-[#3b82f6]/40',
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] gap-1 font-semibold uppercase tracking-wider',
    md: 'px-2.5 py-1 text-xs font-semibold gap-1.5 uppercase tracking-wider',
    lg: 'px-3 py-1.5 text-xs font-bold gap-2 uppercase tracking-widest',
  }[size];

  const iconSizes = {
    sm: 11,
    md: 13,
    lg: 15,
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-xs border ${config.bgColor} ${sizeClasses} transition-all duration-200`}
    >
      <Icon size={iconSizes} className="shrink-0" />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};

