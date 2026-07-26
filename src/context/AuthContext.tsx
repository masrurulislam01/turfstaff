import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  db, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  googleProvider,
  signInWithPopup,
  signInWithPhoneNumber,
  ConfirmationResult,
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  addDoc,
  collection,
  User 
} from '../firebase';
import { StaffUser, StaffRole, ActivityLog } from '../types';

interface AuthContextType {
  firebaseUser: User | null;
  staffUser: StaffUser | null;
  activeRole: StaffRole | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendPhoneCode: (phoneNumber: string, appVerifier: any) => Promise<ConfirmationResult>;
  verifyPhoneCode: (confirmationResult: ConfirmationResult, code: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: StaffRole, title: string, department: string) => Promise<void>;
  demoLogin: (role: StaffRole) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: StaffRole) => void;
  logActivity: (action: string, category: ActivityLog['category'], details: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const DEFAULT_ACCOUNTS: Record<StaffRole, { email: string; pass: string; name: string; title: string; dept: string }> = {
  founder: {
    email: 'founder@company.com',
    pass: 'Founder123!',
    name: 'Sarah Vance',
    title: 'Founder & CEO',
    dept: 'Executive & Strategy'
  },
  cto: {
    email: 'cto@company.com',
    pass: 'CTOSuperAdmin123!',
    name: 'Alex Chen',
    title: 'Super Admin (CTO)',
    dept: 'Engineering & Infrastructure'
  },
  admin: {
    email: 'admin@company.com',
    pass: 'AdminPass123!',
    name: 'Elena Rostova',
    title: 'Lead System Admin',
    dept: 'System Operations & Compliance'
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [staffUser, setStaffUser] = useState<StaffUser | null>(null);
  const [activeRole, setActiveRole] = useState<StaffRole | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Helper to record activity logs in Firestore
  const logActivity = async (action: string, category: ActivityLog['category'], details: string) => {
    if (!staffUser) return;
    try {
      await addDoc(collection(db, 'activityLogs'), {
        userId: staffUser.uid,
        userName: staffUser.displayName,
        userRole: activeRole || staffUser.role,
        action,
        category,
        details,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.error('Failed to log activity to Firestore:', err);
    }
  };

  // Helper to fetch or initialize staff profile
  const fetchStaffProfile = async (uid: string, fallbackEmail?: string) => {
    try {
      const userRef = doc(db, 'users', uid);
      const docSnap = await getDoc(userRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as StaffUser;
        // Update lastLogin
        const updated = { ...data, lastLogin: new Date().toISOString() };
        await updateDoc(userRef, { lastLogin: updated.lastLogin });
        setStaffUser(updated);
        setActiveRole(updated.role);
      } else {
        // Create default profile if new user
        const email = fallbackEmail || auth.currentUser?.email || 'staff@company.com';
        
        // Match default role if email matches default test accounts
        let role: StaffRole = 'admin';
        let name = 'Staff Member';
        let title = 'Operations Specialist';
        let dept = 'Operations';

        if (email.includes('founder')) {
          role = 'founder';
          name = DEFAULT_ACCOUNTS.founder.name;
          title = DEFAULT_ACCOUNTS.founder.title;
          dept = DEFAULT_ACCOUNTS.founder.dept;
        } else if (email.includes('cto')) {
          role = 'cto';
          name = DEFAULT_ACCOUNTS.cto.name;
          title = DEFAULT_ACCOUNTS.cto.title;
          dept = DEFAULT_ACCOUNTS.cto.dept;
        }

        const newUser: StaffUser = {
          uid,
          email,
          displayName: name,
          role,
          title,
          department: dept,
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          status: 'active'
        };

        await setDoc(userRef, newUser);
        setStaffUser(newUser);
        setActiveRole(role);
      }
    } catch (err) {
      console.error('Error loading staff profile:', err);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        await fetchStaffProfile(user.uid, user.email || undefined);
      } else {
        setStaffUser(null);
        setActiveRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      await fetchStaffProfile(res.user.uid, email);
    } catch (err: any) {
      setLoading(false);
      throw err;
    }
  };

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      await fetchStaffProfile(res.user.uid, res.user.email || undefined);
    } catch (err: any) {
      setLoading(false);
      throw err;
    }
  };

  const sendPhoneCode = async (phoneNumber: string, appVerifier: any) => {
    setLoading(true);
    try {
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, appVerifier);
      setLoading(false);
      return confirmationResult;
    } catch (err: any) {
      setLoading(false);
      throw err;
    }
  };

  const verifyPhoneCode = async (confirmationResult: ConfirmationResult, code: string) => {
    setLoading(true);
    try {
      const res = await confirmationResult.confirm(code);
      await fetchStaffProfile(res.user.uid, res.user.phoneNumber || 'phone-user');
    } catch (err: any) {
      setLoading(false);
      throw err;
    }
  };

  const register = async (
    email: string, 
    pass: string, 
    name: string, 
    role: StaffRole, 
    title: string, 
    department: string
  ) => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const newUser: StaffUser = {
        uid: res.user.uid,
        email,
        displayName: name,
        role,
        title: title || (role === 'founder' ? 'Founder & CEO' : role === 'cto' ? 'Super Admin (CTO)' : 'System Admin'),
        department: department || (role === 'founder' ? 'Executive' : role === 'cto' ? 'Engineering' : 'IT Admin'),
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        status: 'active'
      };

      await setDoc(doc(db, 'users', res.user.uid), newUser);
      setStaffUser(newUser);
      setActiveRole(role);

      await addDoc(collection(db, 'activityLogs'), {
        userId: res.user.uid,
        userName: name,
        userRole: role,
        action: 'Account Created',
        category: 'User Management',
        details: `Registered new staff member (${role.toUpperCase()})`,
        timestamp: new Date().toISOString()
      });

    } catch (err) {
      setLoading(false);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = async (role: StaffRole) => {
    setLoading(true);
    const target = DEFAULT_ACCOUNTS[role];
    try {
      try {
        await signInWithEmailAndPassword(auth, target.email, target.pass);
      } catch (signInError: any) {
        // If user doesn't exist in Firebase Auth yet, create it!
        if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
          const res = await createUserWithEmailAndPassword(auth, target.email, target.pass);
          const newUser: StaffUser = {
            uid: res.user.uid,
            email: target.email,
            displayName: target.name,
            role: role,
            title: target.title,
            department: target.dept,
            createdAt: new Date().toISOString(),
            lastLogin: new Date().toISOString(),
            status: 'active'
          };
          await setDoc(doc(db, 'users', res.user.uid), newUser);
        } else {
          throw signInError;
        }
      }
      if (auth.currentUser) {
        await fetchStaffProfile(auth.currentUser.uid, target.email);
        await logActivity('Staff Login', 'Security', `Logged in via Quick Access as ${target.name} (${role.toUpperCase()})`);
      }
    } catch (err) {
      console.error('Demo login error:', err);
      // Fallback in-memory mock login so preview never blocks the user
      const mockUid = `demo-${role}-${Date.now()}`;
      const mockStaff: StaffUser = {
        uid: mockUid,
        email: target.email,
        displayName: target.name,
        role: role,
        title: target.title,
        department: target.dept,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        status: 'active'
      };
      setStaffUser(mockStaff);
      setActiveRole(role);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (staffUser) {
        await logActivity('Staff Logout', 'Security', `Staff member ${staffUser.displayName} logged out`);
      }
      await signOut(auth);
      setStaffUser(null);
      setActiveRole(null);
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      setLoading(false);
    }
  };

  const switchRole = (newRole: StaffRole) => {
    setActiveRole(newRole);
    if (staffUser) {
      logActivity('Role Scope Switch', 'System', `Switched active scope from ${activeRole} to ${newRole}`);
    }
  };

  const refreshProfile = async () => {
    if (staffUser?.uid) {
      await fetchStaffProfile(staffUser.uid, staffUser.email);
    }
  };

  return (
    <AuthContext.Provider value={{
      firebaseUser,
      staffUser,
      activeRole,
      loading,
      login,
      loginWithGoogle,
      sendPhoneCode,
      verifyPhoneCode,
      register,
      demoLogin,
      logout,
      switchRole,
      logActivity,
      refreshProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
