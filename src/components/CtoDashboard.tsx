import React, { useState, useEffect } from 'react';
import { 
  db, 
  doc, 
  onSnapshot, 
  setDoc, 
  collection, 
  addDoc 
} from '../firebase';
import { SystemConfig } from '../types';
import { useAuth } from '../context/AuthContext';
import { RoleBadge } from './RoleBadge';
import { 
  Terminal, 
  Activity, 
  Cpu, 
  Database, 
  Server, 
  AlertOctagon, 
  CheckCircle2, 
  RefreshCw, 
  Layers, 
  ShieldAlert, 
  Zap, 
  Settings, 
  GitBranch,
  Power
} from 'lucide-react';

export const CtoDashboard: React.FC = () => {
  const { staffUser, logActivity } = useAuth();

  const [sysConfig, setSysConfig] = useState<SystemConfig>({
    maintenanceMode: false,
    apiRateLimit: 1200,
    activeDeployRegion: 'asia-southeast1',
    serverHealth: 'optimal',
    dbStatus: 'Connected - 12ms Latency',
    buildVersion: 'v2.4.12-prod',
  });

  const [deploying, setDeploying] = useState(false);
  const [deployLogs, setDeployLogs] = useState<string[]>([
    '[INIT] Container booted on Cloud Run',
    '[FIREBASE] Firestore connection established: ai-studio-staffportal',
    '[RBAC] Security Rules deployed & enforced',
    '[AUTH] Token validation active for staff roles'
  ]);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'systemConfigs', 'current'), (docSnap) => {
      if (docSnap.exists()) {
        setSysConfig(docSnap.data() as SystemConfig);
      }
    });

    return () => unsub();
  }, []);

  const handleToggleMaintenanceMode = async () => {
    try {
      const nextState = !sysConfig.maintenanceMode;
      const updated: SystemConfig = {
        ...sysConfig,
        maintenanceMode: nextState,
        updatedBy: staffUser?.displayName || 'CTO',
        updatedAt: new Date().toISOString()
      };

      await setDoc(doc(db, 'systemConfigs', 'current'), updated);
      await logActivity(
        'System Maintenance Toggle', 
        'Infrastructure', 
        `CTO toggled System Maintenance Mode to ${nextState ? 'ACTIVE (SYSTEM LOCKED)' : 'OFF (NORMAL OPERATIONAL)'}`
      );
    } catch (err) {
      console.error('Failed to toggle maintenance mode:', err);
    }
  };

  const handleTriggerDeploy = async () => {
    setDeploying(true);
    const newLog = `[DEPLOY] Triggered hotfix sync by CTO at ${new Date().toLocaleTimeString()}`;
    setDeployLogs(prev => [newLog, ...prev]);

    await new Promise(r => setTimeout(r, 1500));

    try {
      const nextVer = `v2.4.${Math.floor(Math.random() * 50) + 15}-prod`;
      await setDoc(doc(db, 'systemConfigs', 'current'), {
        ...sysConfig,
        buildVersion: nextVer,
        updatedAt: new Date().toISOString()
      });
      await logActivity('Deployment Rollout', 'Infrastructure', `Deployed production build ${nextVer}`);
      setDeployLogs(prev => [`[SUCCESS] Build ${nextVer} live in ${sysConfig.activeDeployRegion}`, ...prev]);
    } catch (err) {
      console.error('Deploy error:', err);
    } finally {
      setDeploying(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 sm:p-8 bg-[#FAF9F6] border border-[#e4e2e1] rounded-2xl shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-[#296483] text-white font-bold text-[10px] uppercase tracking-wider rounded-full shadow-xs">
              CTO Infrastructure
            </span>
            <span className="text-xs text-[#336942] font-bold flex items-center gap-1">
              <Terminal size={14} /> System Command
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1b1c1c]">
            CTO Infrastructure & Command Center
          </h2>
          <p className="text-xs text-[#414941] mt-1 max-w-xl leading-relaxed">
            Real-time server telemetry, cluster maintenance killswitch, deployment pipelines, and global security audit controls.
          </p>
        </div>

        <button
          onClick={handleToggleMaintenanceMode}
          className={`px-5 py-2.5 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer self-start md:self-auto ${
            sysConfig.maintenanceMode
              ? 'bg-[#9e4225] text-white animate-pulse'
              : 'bg-[#336942] hover:bg-[#275333] text-white'
          }`}
        >
          <Power size={16} />
          <span>
            {sysConfig.maintenanceMode ? 'DISABLE Maintenance Mode' : 'ENABLE Maintenance Mode'}
          </span>
        </button>
      </div>

      {/* System Maintenance Alert Banner if Active */}
      {sysConfig.maintenanceMode && (
        <div className="p-4 rounded-2xl bg-[#9e4225]/10 border border-[#9e4225] text-[#9e4225] text-xs flex items-center justify-between gap-4 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <AlertOctagon size={24} className="text-[#9e4225] shrink-0" />
            <div>
              <p className="font-bold text-sm text-[#1b1c1c]">EMERGENCY SYSTEM MAINTENANCE MODE ACTIVE</p>
              <p className="text-[11px] text-[#414941]">
                All non-CTO operations are currently restricted. Firestore broadcast is live across all connected staff sessions.
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-[#9e4225] text-white font-mono text-[10px] font-bold rounded-full">LOCKED</span>
        </div>
      )}

      {/* Cluster Hardware Telemetry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Server Latency</span>
            <div className="p-2 rounded-xl bg-[#336942]/10 text-[#336942]">
              <Activity size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">14 ms</p>
          <p className="text-[10px] text-[#336942] font-bold mt-1">Region: {sysConfig.activeDeployRegion}</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Cloud Run CPU Load</span>
            <div className="p-2 rounded-xl bg-[#296483]/10 text-[#296483]">
              <Cpu size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">18.4%</p>
          <p className="text-[10px] text-[#414941] font-semibold mt-1">Auto-scaling instances: 2/10</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Firestore DB Engine</span>
            <div className="p-2 rounded-xl bg-[#9e4225]/10 text-[#9e4225]">
              <Database size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-[#1b1c1c]">Optimal</p>
          <p className="text-[10px] text-[#336942] font-bold mt-1">Security Rules Enforced</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#e4e2e1] shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#414941]">Active Build Version</span>
            <div className="p-2 rounded-xl bg-[#c5a059]/10 text-[#c5a059]">
              <Layers size={18} />
            </div>
          </div>
          <p className="text-lg font-mono font-bold text-[#1b1c1c] mt-1">
            {sysConfig.buildVersion}
          </p>
          <p className="text-[10px] text-[#414941] mt-1 font-semibold">Live in Cloud Run Container</p>
        </div>

      </div>

      {/* Deployment & Terminal Logs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Terminal Logs Window */}
        <div className="lg:col-span-8 bg-[#1b1c1c] rounded-2xl border border-[#e4e2e1] p-6 font-mono text-xs shadow-xl text-white">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
              <span className="text-gray-400 font-bold ml-2 text-[11px]">cto@kineticmeadow-prod:~$</span>
            </div>

            <button
              onClick={handleTriggerDeploy}
              disabled={deploying}
              className="px-3 py-1.5 rounded-xl bg-[#336942] hover:bg-[#275333] text-white font-bold text-[10px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={12} className={deploying ? 'animate-spin' : ''} />
              <span>{deploying ? 'Deploying...' : 'Trigger Hotfix Rollout'}</span>
            </button>
          </div>

          <div className="space-y-2 h-56 overflow-y-auto text-gray-300">
            {deployLogs.map((log, idx) => (
              <p key={idx} className={log.includes('[SUCCESS]') ? 'text-emerald-400 font-bold' : log.includes('[DEPLOY]') ? 'text-yellow-400' : 'text-gray-400'}>
                {log}
              </p>
            ))}
          </div>
        </div>

        {/* System Controls & Configs */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#e4e2e1] p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-[#336942]/10 text-[#336942] rounded-xl">
              <Settings size={18} />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
                Security & Throttling
              </h3>
              <p className="text-xs text-[#414941]">CTO Threshold Settings</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
              <span className="text-[#414941] uppercase text-[10px] font-bold">API Rate Limiter</span>
              <p className="font-bold text-[#1b1c1c] mt-0.5">
                {sysConfig.apiRateLimit} Req / Minute
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
              <span className="text-[#414941] uppercase text-[10px] font-bold">Cloud Region Ingress</span>
              <p className="font-bold text-[#1b1c1c] mt-0.5">
                {sysConfig.activeDeployRegion}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#f6f3f2] border border-[#e4e2e1]">
              <span className="text-[#414941] uppercase text-[10px] font-bold">Firebase Auth Security</span>
              <p className="font-bold text-[#336942] mt-0.5">
                Strict JWT & OAuth Verification Active
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
