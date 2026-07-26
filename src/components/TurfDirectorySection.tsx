import React, { useState } from 'react';
import { TurfListing } from '../types';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  Plus, 
  Search, 
  Star, 
  Power, 
  Edit3, 
  X,
  CheckCircle2,
  DollarSign
} from 'lucide-react';

interface Props {
  turfs: TurfListing[];
  onToggleFeature: (id: string) => void;
  onToggleDeactivate: (id: string) => void;
  onAddTurf: (newTurf: Omit<TurfListing, 'id' | 'submittedAt'>) => void;
  onUpdateTurf: (turf: TurfListing) => void;
}

export const TurfDirectorySection: React.FC<Props> = ({ 
  turfs, 
  onToggleFeature, 
  onToggleDeactivate,
  onAddTurf,
  onUpdateTurf
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [isAdding, setIsAdding] = useState(false);
  const [editingTurf, setEditingTurf] = useState<TurfListing | null>(null);

  // New Turf Form State
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('London');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [hourlyRate, setHourlyRate] = useState(80);
  const [sportTypes, setSportTypes] = useState('Football, 5-a-side');
  const [dimensions, setDimensions] = useState('40m x 20m');
  const [description, setDescription] = useState('');

  const approvedTurfs = turfs.filter(t => t.status !== 'rejected');

  const filteredTurfs = approvedTurfs.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.ownerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity === 'all' || t.city.toLowerCase() === selectedCity.toLowerCase();
    return matchesSearch && matchesCity;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location || !ownerName) return;

    onAddTurf({
      name,
      location,
      city,
      ownerName,
      ownerEmail: ownerEmail || 'owner@turf.com',
      sportTypes: sportTypes.split(',').map(s => s.trim()),
      hourlyRate: Number(hourlyRate),
      isFeatured: false,
      status: 'approved',
      photos: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'],
      amenities: ['Floodlights', 'Changing Rooms', 'Parking'],
      dimensions,
      description: description || 'High-performance sports venue.',
      rating: 5.0
    });

    setIsAdding(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setLocation('');
    setOwnerName('');
    setOwnerEmail('');
    setHourlyRate(80);
    setDescription('');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Turf Directory & Management</h2>
          <p className="text-sm text-[#414941] mt-1">
            Manage active marketplace venues, promote top turfs, and add new partner listings.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2.5 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus size={16} /> Add New Turf Venue
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-[#e4e2e1] shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
        
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-3 text-[#414941]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search venue, owner or location..."
            className="w-full pl-10 pr-4 py-2 bg-[#f6f3f2] border-none rounded-xl text-xs text-[#1b1c1c] placeholder-[#888888] outline-none focus:ring-2 focus:ring-[#336942]"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs font-bold text-[#414941]">City:</span>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="p-2 bg-[#f6f3f2] border border-transparent hover:border-[#e4e2e1] rounded-xl text-xs font-bold text-[#1b1c1c] outline-none cursor-pointer"
          >
            <option value="all">All Locations</option>
            <option value="london">London</option>
            <option value="new york">New York</option>
            <option value="valencia">Valencia</option>
            <option value="dubai">Dubai</option>
          </select>
        </div>

      </div>

      {/* Turf Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTurfs.map((turf) => (
          <div 
            key={turf.id} 
            className="bg-white rounded-2xl border border-[#e4e2e1] shadow-xs overflow-hidden flex flex-col hover:shadow-md transition-all group"
          >
            
            {/* Image Banner */}
            <div className="relative h-44 bg-[#f6f3f2]">
              <img 
                src={turf.photos[0]} 
                alt={turf.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 flex gap-2">
                {turf.isFeatured && (
                  <span className="px-2.5 py-1 bg-[#9e4225] text-white text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs flex items-center gap-1">
                    <Sparkles size={11} /> Featured
                  </span>
                )}
                <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs ${
                  turf.status === 'deactivated'
                    ? 'bg-black/70 text-white'
                    : 'bg-white/90 text-[#336942] backdrop-blur-xs'
                }`}>
                  {turf.status}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-white/90 backdrop-blur-xs text-[#1b1c1c] font-bold text-xs rounded-lg shadow-xs flex items-center gap-1">
                <Star size={12} className="fill-[#c5a059] text-[#c5a059]" />
                {turf.rating || 4.8}
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c] leading-snug">
                  {turf.name}
                </h3>
                <p className="text-xs text-[#414941] flex items-center gap-1 mt-1">
                  <MapPin size={13} className="text-[#9e4225]" /> {turf.location}
                </p>

                <div className="flex flex-wrap gap-1 mt-3">
                  {turf.sportTypes.map((sport, i) => (
                    <span 
                      key={i}
                      className="px-2 py-0.5 bg-[#E5F4FD] text-[#296483] rounded-full text-[10px] font-bold"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#e4e2e1] flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-[#414941] uppercase">Owner</p>
                  <p className="text-xs font-semibold text-[#1b1c1c]">{turf.ownerName}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-[#414941] uppercase">Rate</p>
                  <p className="text-sm font-bold text-[#336942]">${turf.hourlyRate}/hr</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => onToggleFeature(turf.id)}
                  className={`flex-1 py-2 px-2 text-[11px] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 border ${
                    turf.isFeatured
                      ? 'border-[#9e4225] bg-[#9e4225]/10 text-[#9e4225]'
                      : 'border-[#e4e2e1] bg-[#f6f3f2] text-[#414941] hover:border-[#9e4225]'
                  }`}
                  title="Promote / Feature on Marketplace"
                >
                  <Sparkles size={12} />
                  {turf.isFeatured ? 'Featured' : 'Promote'}
                </button>

                <button
                  onClick={() => setEditingTurf(turf)}
                  className="py-2 px-3 border border-[#e4e2e1] hover:border-[#336942] text-[#414941] hover:text-[#336942] rounded-xl text-xs font-bold transition-all cursor-pointer"
                  title="Edit Details"
                >
                  <Edit3 size={14} />
                </button>

                <button
                  onClick={() => onToggleDeactivate(turf.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    turf.status === 'deactivated'
                      ? 'bg-[#336942] text-white border-transparent'
                      : 'bg-[#f6f3f2] text-[#9e4225] border-[#e4e2e1] hover:bg-[#9e4225]/10'
                  }`}
                  title={turf.status === 'deactivated' ? 'Activate Turf' : 'Deactivate Turf'}
                >
                  <Power size={14} />
                </button>
              </div>

            </div>

          </div>
        ))}
      </div>

      {/* ADD NEW TURF MODAL */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white max-w-xl w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1]">
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                Register New Sports Turf
              </h3>
              <button 
                onClick={() => setIsAdding(false)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Venue Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Apex Football Center"
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none focus:ring-2 focus:ring-[#336942]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="London"
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Hourly Rate ($) *
                  </label>
                  <input
                    type="number"
                    required
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Full Address / Location *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="12 Greenwich Park Road"
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Owner Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="John Miller"
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                    Owner Email
                  </label>
                  <input
                    type="email"
                    value={ownerEmail}
                    onChange={(e) => setOwnerEmail(e.target.value)}
                    placeholder="john@apex.com"
                    className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-[#414941] mb-1">
                  Sports Offered (comma separated)
                </label>
                <input
                  type="text"
                  value={sportTypes}
                  onChange={(e) => setSportTypes(e.target.value)}
                  placeholder="Football, 5-a-side, Outdoor"
                  className="w-full p-2.5 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs text-[#1b1c1c] outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold hover:bg-[#275333] shadow-xs"
                >
                  Publish Turf
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT TURF MODAL */}
      {editingTurf && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl p-6 border border-[#e4e2e1] space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
              Edit Turf: {editingTurf.name}
            </h3>

            <div>
              <label className="block text-xs font-bold text-[#414941] mb-1">Hourly Rate ($)</label>
              <input 
                type="number"
                value={editingTurf.hourlyRate}
                onChange={(e) => setEditingTurf({ ...editingTurf, hourlyRate: Number(e.target.value) })}
                className="w-full p-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#414941] mb-1">Dimensions</label>
              <input 
                type="text"
                value={editingTurf.dimensions}
                onChange={(e) => setEditingTurf({ ...editingTurf, dimensions: e.target.value })}
                className="w-full p-2 bg-[#f6f3f2] border border-[#e4e2e1] rounded-xl text-xs font-bold"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingTurf(null)}
                className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onUpdateTurf(editingTurf);
                  setEditingTurf(null);
                }}
                className="px-5 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
