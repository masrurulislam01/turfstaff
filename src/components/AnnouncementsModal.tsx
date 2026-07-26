import React, { useState, useEffect } from 'react';
import { db, collection, onSnapshot, query, orderBy, limit } from '../firebase';
import { Announcement } from '../types';
import { RoleBadge } from './RoleBadge';
import { Megaphone, X, Clock, Sparkles } from 'lucide-react';

interface AnnouncementsModalProps {
  onClose: () => void;
}

export const AnnouncementsModal: React.FC<AnnouncementsModalProps> = ({ onClose }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(15));
    const unsub = onSnapshot(q, (snapshot) => {
      const list: Announcement[] = [];
      snapshot.forEach((d) => {
        list.push({ id: d.id, ...d.data() } as Announcement);
      });
      setAnnouncements(list);
    });

    return () => unsub();
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-[#121212] border border-[#262626] rounded-xs shadow-2xl max-w-xl w-full max-h-[85vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#262626] flex items-center justify-between bg-[#080808]">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#c5a059]/10 text-[#c5a059] rounded-xs border border-[#c5a059]/20">
              <Megaphone size={20} />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                Staff Announcements Stream
              </h3>
              <p className="text-xs text-[#888888]">
                Real-time Firestore broadcasts from Founder, CTO, and Admin Leadership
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

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {announcements.length === 0 ? (
            <div className="py-12 text-center text-[#888888] space-y-2">
              <Sparkles size={28} className="mx-auto text-[#c5a059]" />
              <p className="text-xs">No recent staff announcements posted yet.</p>
            </div>
          ) : (
            announcements.map((a) => (
              <div 
                key={a.id || a.createdAt}
                className="p-4 rounded-xs bg-[#080808] border border-[#262626] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <RoleBadge role={a.authorRole} size="sm" />
                    <span className="text-xs font-bold text-white">{a.authorName}</span>
                  </div>
                  <span className="text-[10px] text-[#888888] font-mono flex items-center gap-1">
                    <Clock size={10} /> {new Date(a.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <h4 className="font-serif text-sm font-bold text-white">{a.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{a.content}</p>
                
                <div className="pt-2 flex items-center justify-between text-[10px] text-[#888888]">
                  <span>Audience: <strong className="text-white uppercase">{a.targetRole}</strong></span>
                  <span className="capitalize font-semibold text-[#c5a059]">Priority: {a.priority || 'high'}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#080808] border-t border-[#262626] text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#c5a059] text-black hover:bg-[#d4af37] rounded-xs font-bold text-xs uppercase tracking-wider"
          >
            Close Feed
          </button>
        </div>

      </div>
    </div>
  );
};
