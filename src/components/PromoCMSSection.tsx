import React, { useState } from 'react';
import { PromoPost } from '../types';
import { 
  Megaphone, 
  Plus, 
  Sparkles, 
  Tag, 
  Users, 
  Calendar, 
  X,
  Share2,
  Eye
} from 'lucide-react';

interface Props {
  promos: PromoPost[];
  onCreatePromo: (newPost: Omit<PromoPost, 'id' | 'publishDate' | 'clicks'>) => void;
  onDeletePromo: (id: string) => void;
}

export const PromoCMSSection: React.FC<Props> = ({ promos, onCreatePromo, onDeletePromo }) => {
  const [isCreating, setIsCreating] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [targetSport, setTargetSport] = useState('Football');
  const [discountCode, setDiscountCode] = useState('');
  const [audience, setAudience] = useState<'all' | 'players' | 'turf_managers'>('players');
  const [bannerImage, setBannerImage] = useState('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    onCreatePromo({
      title,
      content,
      targetSport,
      discountCode: discountCode || undefined,
      audience,
      status: 'published',
      bannerImage
    });

    setIsCreating(false);
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setContent('');
    setDiscountCode('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Promo & Social Content CMS</h2>
          <p className="text-sm text-[#414941] mt-1">
            Create promotional posts, match discounts, and targeted social marketing announcements.
          </p>
        </div>

        <button
          onClick={() => setIsCreating(true)}
          className="px-5 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Create Promo Announcement
        </button>
      </div>

      {/* Promos Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {promos.map((promo) => (
          <div 
            key={promo.id} 
            className="bg-white rounded-2xl border border-[#e4e2e1] overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              <div className="h-40 bg-[#f6f3f2] relative">
                <img 
                  src={promo.bannerImage} 
                  alt={promo.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 bg-[#336942] text-white text-[10px] font-bold uppercase rounded-full shadow-xs">
                    {promo.targetSport}
                  </span>
                  <span className="px-2.5 py-1 bg-white/90 text-[#1b1c1c] text-[10px] font-bold uppercase rounded-full shadow-xs">
                    {promo.status}
                  </span>
                </div>

                {promo.discountCode && (
                  <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#9e4225] text-white font-mono font-bold text-xs rounded-lg shadow-xs flex items-center gap-1">
                    <Tag size={12} /> {promo.discountCode}
                  </div>
                )}
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                  {promo.title}
                </h3>
                <p className="text-xs text-[#414941] leading-relaxed">
                  {promo.content}
                </p>
              </div>
            </div>

            <div className="p-5 pt-3 border-t border-[#e4e2e1] flex items-center justify-between text-xs text-[#414941]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 font-bold text-[#336942]">
                  <Eye size={14} /> {promo.clicks || 0} Engagement Clicks
                </span>
                <span>• Audience: <strong className="capitalize">{promo.audience}</strong></span>
              </div>

              <button
                onClick={() => onDeletePromo(promo.id)}
                className="text-xs text-[#9e4225] font-bold hover:underline cursor-pointer"
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* CREATE PROMO MODAL */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1]">
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                New Promo Campaign Post
              </h3>
              <button 
                onClick={() => setIsCreating(false)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Midnight Football Blitz - 20% Off"
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none focus:ring-2 focus:ring-[#336942]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Promo Copy / Announcement Content *
                </label>
                <textarea
                  required
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Enter promotion details, terms and pitch availability..."
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Target Sport
                  </label>
                  <select
                    value={targetSport}
                    onChange={(e) => setTargetSport(e.target.value)}
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none"
                  >
                    <option value="Football">Football</option>
                    <option value="Basketball">Basketball</option>
                    <option value="Tennis">Tennis</option>
                    <option value="Cricket">Cricket</option>
                    <option value="All Sports">All Sports</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Discount Voucher Code
                  </label>
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="e.g. BLITZ20"
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-mono uppercase font-bold text-[#1b1c1c] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Target Audience
                </label>
                <select
                  value={audience}
                  onChange={(e) => setAudience(e.target.value as any)}
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none"
                >
                  <option value="players">Players & Match Organizers</option>
                  <option value="turf_managers">Turf Owners & Managers</option>
                  <option value="all">Everyone (Public Broadcast)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold hover:bg-[#275333] shadow-xs"
                >
                  Publish Promo Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
