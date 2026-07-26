import React, { useState } from 'react';
import { TurfListing } from '../types';
import { 
  CheckCircle2, 
  XCircle, 
  Eye, 
  MapPin, 
  ShieldCheck, 
  Sparkles,
  X,
  Building2,
  DollarSign
} from 'lucide-react';

interface Props {
  turfs: TurfListing[];
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export const TurfApprovalsSection: React.FC<Props> = ({ turfs, onApprove, onReject }) => {
  const [selectedTurf, setSelectedTurf] = useState<TurfListing | null>(null);
  const [activeTab, setActiveTab] = useState<'pending' | 'history'>('pending');

  const pendingTurfs = turfs.filter(t => t.status === 'pending');
  const processedTurfs = turfs.filter(t => t.status !== 'pending');

  return (
    <div className="space-y-6">
      
      {/* Header & Section Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Turf Listing Approvals</h2>
          <p className="text-sm text-[#414941] mt-1">
            Review and verify pending sports facilities and manager accounts before public publication.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-[#f0eded] p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'pending'
                ? 'bg-white text-[#336942] shadow-sm'
                : 'text-[#414941] hover:text-[#1b1c1c]'
            }`}
          >
            Pending ({pendingTurfs.length})
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'bg-white text-[#336942] shadow-sm'
                : 'text-[#414941] hover:text-[#1b1c1c]'
            }`}
          >
            Processed ({processedTurfs.length})
          </button>
        </div>
      </div>

      {/* Main Table / List */}
      {activeTab === 'pending' ? (
        pendingTurfs.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-[#e4e2e1] shadow-sm">
            <ShieldCheck size={48} className="mx-auto text-[#336942] mb-3 opacity-80" />
            <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">Queue Completely Clear</h3>
            <p className="text-xs text-[#414941] mt-1">
              All submitted turf listings have been processed and approved!
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                    <th className="px-6 py-4">Turf Name</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Owner / Manager</th>
                    <th className="px-6 py-4">Sports</th>
                    <th className="px-6 py-4">Rate</th>
                    <th className="px-6 py-4">Submitted</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
                  {pendingTurfs.map((turf) => (
                    <tr key={turf.id} className="hover:bg-[#fcf9f8] transition-colors">
                      <td className="px-6 py-4 font-bold">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#E5F4FD] text-[#296483] flex items-center justify-center font-bold shrink-0">
                            <Building2 size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-[#1b1c1c]">{turf.name}</p>
                            <p className="text-[10px] text-[#414941]">{turf.dimensions}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-[#414941]">
                        <div className="flex items-center gap-1">
                          <MapPin size={13} className="text-[#9e4225]" />
                          <span>{turf.location}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 font-medium">
                        <p>{turf.ownerName}</p>
                        <p className="text-[10px] text-[#414941]">{turf.ownerEmail}</p>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {turf.sportTypes.map((sport, idx) => (
                            <span 
                              key={idx} 
                              className="px-2 py-0.5 bg-[#E5F4FD] text-[#296483] rounded-full text-[10px] font-bold"
                            >
                              {sport}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="px-6 py-4 font-bold text-[#336942]">
                        ${turf.hourlyRate}/hr
                      </td>

                      <td className="px-6 py-4 text-[#414941] text-[11px]">
                        {turf.submittedAt}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedTurf(turf)}
                            className="p-2 text-[#414941] hover:text-[#336942] hover:bg-[#f0eded] rounded-lg transition-all cursor-pointer"
                            title="Inspect Turf Details"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => onApprove(turf.id)}
                            className="px-3 py-1.5 bg-[#336942] hover:bg-[#275333] text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                          >
                            <CheckCircle2 size={13} /> Approve
                          </button>
                          <button
                            onClick={() => onReject(turf.id)}
                            className="px-3 py-1.5 bg-[#9e4225] hover:bg-[#7e341d] text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 shadow-xs"
                          >
                            <XCircle size={13} /> Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-[#e4e2e1] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f6f3f2] border-b border-[#e4e2e1] text-[11px] font-bold text-[#414941] uppercase tracking-wider">
                  <th className="px-6 py-4">Turf Name</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4e2e1]/60 text-xs text-[#1b1c1c]">
                {processedTurfs.map((turf) => (
                  <tr key={turf.id} className="hover:bg-[#fcf9f8]">
                    <td className="px-6 py-4 font-bold">{turf.name}</td>
                    <td className="px-6 py-4 text-[#414941]">{turf.location}</td>
                    <td className="px-6 py-4">{turf.ownerName}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        turf.status === 'approved' 
                          ? 'bg-[#5A9A67]/15 text-[#336942]' 
                          : 'bg-[#9e4225]/15 text-[#9e4225]'
                      }`}>
                        {turf.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedTurf(turf)}
                        className="p-1.5 text-[#336942] hover:bg-[#f0eded] rounded-md font-bold text-xs cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INSPECTION MODAL */}
      {selectedTurf && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white max-w-2xl w-full rounded-2xl shadow-2xl overflow-hidden border border-[#e4e2e1] max-h-[90vh] flex flex-col">
            
            <div className="p-5 border-b border-[#e4e2e1] flex justify-between items-center bg-[#fcf9f8]">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#336942]/10 text-[#336942] rounded-md">
                  <ShieldCheck size={18} />
                </span>
                <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                  Inspection: {selectedTurf.name}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedTurf(null)}
                className="p-1 text-[#414941] hover:text-[#1b1c1c] rounded-md hover:bg-[#e4e2e1] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Photo Preview Gallery */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#414941] mb-2">
                  Uploaded Facility Photos
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {selectedTurf.photos.map((photo, i) => (
                    <img 
                      key={i} 
                      src={photo} 
                      alt={selectedTurf.name}
                      className="w-full h-40 object-cover rounded-xl border border-[#e4e2e1]" 
                    />
                  ))}
                </div>
              </div>

              {/* Description & Overview */}
              <div className="bg-[#f6f3f2] p-4 rounded-xl border border-[#e4e2e1]/60">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#414941] mb-1">
                  Manager Description
                </p>
                <p className="text-xs text-[#1b1c1c] leading-relaxed">
                  {selectedTurf.description}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-3 bg-[#FAF9F6] border border-[#e4e2e1] rounded-xl">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Hourly Rate</p>
                  <p className="text-sm font-bold text-[#336942] mt-0.5">${selectedTurf.hourlyRate}/hr</p>
                </div>

                <div className="p-3 bg-[#FAF9F6] border border-[#e4e2e1] rounded-xl">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Dimensions</p>
                  <p className="text-sm font-bold text-[#1b1c1c] mt-0.5">{selectedTurf.dimensions}</p>
                </div>

                <div className="p-3 bg-[#FAF9F6] border border-[#e4e2e1] rounded-xl">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">City</p>
                  <p className="text-sm font-bold text-[#1b1c1c] mt-0.5">{selectedTurf.city}</p>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#414941] mb-2">
                  Included Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedTurf.amenities.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1 bg-[#E5F4FD] text-[#296483] rounded-full text-xs font-semibold flex items-center gap-1"
                    >
                      <Sparkles size={12} /> {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verification Info */}
              <div className="p-4 bg-[#5A9A67]/10 border border-[#5A9A67]/30 rounded-xl flex items-center gap-3 text-xs text-[#336942]">
                <ShieldCheck size={20} className="shrink-0 text-[#336942]" />
                <div>
                  <p className="font-bold">Ownership Documents Attached</p>
                  <p className="text-[11px] opacity-90">Corporate business tax license & venue deed verified by automated checks.</p>
                </div>
              </div>

            </div>

            {/* Modal Actions */}
            <div className="p-4 bg-[#f6f3f2] border-t border-[#e4e2e1] flex justify-end gap-3">
              <button
                onClick={() => setSelectedTurf(null)}
                className="px-4 py-2 border border-[#e4e2e1] rounded-xl text-xs font-bold text-[#414941] hover:bg-white transition-colors cursor-pointer"
              >
                Close
              </button>
              
              {selectedTurf.status === 'pending' && (
                <>
                  <button
                    onClick={() => {
                      onReject(selectedTurf.id);
                      setSelectedTurf(null);
                    }}
                    className="px-4 py-2 bg-[#9e4225] text-white rounded-xl text-xs font-bold hover:bg-[#7e341d] transition-colors cursor-pointer"
                  >
                    Reject Listing
                  </button>
                  <button
                    onClick={() => {
                      onApprove(selectedTurf.id);
                      setSelectedTurf(null);
                    }}
                    className="px-6 py-2 bg-[#336942] text-white rounded-xl text-xs font-bold hover:bg-[#275333] transition-colors cursor-pointer shadow-sm"
                  >
                    Approve & Publish Listing
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
