import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginView } from './components/LoginView';
import { AdminDashboard } from './components/AdminDashboard';
import { FounderDashboard } from './components/FounderDashboard';
import { CtoDashboard } from './components/CtoDashboard';
import { AccessDeniedModal } from './components/AccessDeniedModal';
import { AnnouncementsModal } from './components/AnnouncementsModal';
import { StaffDirectoryModal } from './components/StaffDirectoryModal';
import { StaffRole } from './types';
import { FileText, Settings, Megaphone } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { staffUser, activeRole, loading, switchRole } = useAuth();

  // Navigation Tab State
  const [currentTab, setCurrentTab] = useState<string>('dashboard');

  // Restricted Access Modal state
  const [accessDeniedState, setAccessDeniedState] = useState<{
    requiredRole: StaffRole;
    pageName: string;
  } | null>(null);

  // Modal Overlays
  const [showAnnouncementsModal, setShowAnnouncementsModal] = useState(false);
  const [showDirectoryModal, setShowDirectoryModal] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-[#1b1c1c] font-sans">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-2 border-[#e4e2e1] border-t-[#336942] rounded-full animate-spin mx-auto"></div>
          <p className="text-xs font-bold text-[#414941] uppercase tracking-wider">
            Loading Kinetic Meadow Control Center...
          </p>
        </div>
      </div>
    );
  }

  // If not authenticated, render LoginView
  if (!staffUser) {
    return <LoginView />;
  }

  const handleRestrictedClick = (requiredRole: StaffRole, pageName: string) => {
    setAccessDeniedState({ requiredRole, pageName });
  };

  const handleSwitchRoleFromModal = (newRole: StaffRole) => {
    switchRole(newRole);
    setCurrentTab(newRole);
    setAccessDeniedState(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1b1c1c] flex flex-col font-sans selection:bg-[#336942] selection:text-white">
      
      {/* Top Navbar */}
      <Navbar 
        onOpenAnnouncements={() => setShowAnnouncementsModal(true)}
        onOpenDirectory={() => setShowDirectoryModal(true)}
        onOpenBroadcastModal={() => setCurrentTab('broadcasts')}
      />

      {/* Main App Body */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
        
        {/* Left Navigation Sidebar */}
        <Sidebar 
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          activeRole={activeRole || 'admin'}
          onRestrictedClick={handleRestrictedClick}
        />

        {/* Main Content Workspace */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto min-w-0">
          
          {/* Admin Operations Sub-Tabs */}
          {['dashboard', 'approvals', 'users', 'turfs', 'bookings', 'payouts', 'disputes', 'promo', 'analytics', 'broadcasts', 'admin'].includes(currentTab) && (
            <AdminDashboard 
              activeTab={currentTab} 
              onNavigateTab={(t) => setCurrentTab(t)} 
            />
          )}
          
          {/* Executive Portals */}
          {currentTab === 'founder' && <FounderDashboard />}
          
          {currentTab === 'cto' && <CtoDashboard />}

          {/* Audit Logs Tab */}
          {currentTab === 'audit' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 bg-white text-[#1b1c1c] rounded-2xl border border-[#e4e2e1] shadow-sm">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2 text-[#1b1c1c]">
                  <FileText className="text-[#336942]" /> System Security & Audit Log Trail
                </h2>
                <p className="text-xs text-[#414941] mt-1">
                  Full security history of logins, privilege updates, and Firestore document changes.
                </p>
              </div>
              <AdminDashboard activeTab="users" />
            </div>
          )}

          {/* System Settings Tab */}
          {currentTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="p-6 bg-white text-[#1b1c1c] rounded-2xl border border-[#e4e2e1] shadow-sm">
                <h2 className="font-serif text-xl font-bold flex items-center gap-2 text-[#1b1c1c]">
                  <Settings className="text-[#336942]" /> System Infrastructure Configuration
                </h2>
                <p className="text-xs text-[#414941] mt-1">
                  Platform deployment region, database connection pools, and API rate limits.
                </p>
              </div>
              <CtoDashboard />
            </div>
          )}

        </main>
      </div>

      {/* Access Denied Modal Overlay */}
      {accessDeniedState && (
        <AccessDeniedModal
          requiredRole={accessDeniedState.requiredRole}
          currentRole={activeRole || 'admin'}
          pageName={accessDeniedState.pageName}
          onClose={() => setAccessDeniedState(null)}
          onSwitchRole={handleSwitchRoleFromModal}
        />
      )}

      {/* Announcements Stream Modal Overlay */}
      {showAnnouncementsModal && (
        <AnnouncementsModal onClose={() => setShowAnnouncementsModal(false)} />
      )}

      {/* Staff Directory Modal Overlay */}
      {showDirectoryModal && (
        <StaffDirectoryModal onClose={() => setShowDirectoryModal(false)} />
      )}

    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <MainLayout />
    </AuthProvider>
  );
}
