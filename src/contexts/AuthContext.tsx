import { createContext, useContext, useEffect, useState } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase/client';
import { getUserByAuthId } from '@/lib/api/users';

export type UserProfile = {
  id: string;
  auth_id: string;
  role: 'admin' | 'merchant' | 'user';
  full_name: string | null;
  email: string;
  avatar_url: string | null;
  phone: string | null;
  created_at: string;
};

export type MerchantProfile = {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  business_type: string | null;
  location: string | null;
  status: 'active' | 'pending' | 'suspended';
  campaigns_count: number;
  total_revenue: number;
  avg_rating: number;
  joined_date: string | null;
  last_active: string | null;
};

type AuthContextType = {
  user: User | null;
  userProfile: UserProfile | null;
  merchantProfile: MerchantProfile | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  isMerchant: boolean;
  isMerchantActive: boolean;
  canModify: boolean; // true if admin OR (merchant AND status='active')
  openAuthModal: (view: "login" | "signup") => void;
  authModalOpen: boolean;
  authModalView: "login" | "signup";
  closeAuthModal: () => void;
  refreshUserProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  merchantProfile: null,
  session: null,
  loading: true,
  isAdmin: false,
  isMerchant: false,
  isMerchantActive: false,
  canModify: false,
  openAuthModal: () => {},
  authModalOpen: false,
  authModalView: "login",
  closeAuthModal: () => {},
  refreshUserProfile: async () => {},
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [merchantProfile, setMerchantProfile] = useState<MerchantProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<"login" | "signup">("login");

  // Derived states
  const isAdmin = userProfile?.role === 'admin';
  const isMerchant = userProfile?.role === 'merchant';
  const isMerchantActive = merchantProfile?.status === 'active';
  const canModify = isAdmin || (isMerchant && isMerchantActive);

  const openAuthModal = (view: "login" | "signup") => {
    setAuthModalView(view);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  // Fetch user profile and merchant data
  const fetchUserProfile = async (authUser: User) => {
    try {
      const profile = await getUserByAuthId(authUser.id);
      
      if (!profile) {
        console.warn('No user profile found. Please run database migrations or create user manually.');
        console.warn('User auth_id:', authUser.id);
        console.warn('User email:', authUser.email);
        // Set a minimal profile to prevent errors
        setUserProfile(null);
        setMerchantProfile(null);
        return;
      }
      
      setUserProfile(profile);

      // If user is a merchant, fetch merchant profile
      if (profile?.role === 'merchant') {
        const { data: merchant, error } = await supabase
          .from('merchants')
          .select('*')
          .eq('user_id', profile.id)
          .single();

        if (!error && merchant) {
          setMerchantProfile(merchant);
        } else if (error) {
          console.error('Error fetching merchant profile:', error);
          setMerchantProfile(null);
        }
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      // Don't throw, just log the error
    }
  };

  const refreshUserProfile = async () => {
    if (user) {
      await fetchUserProfile(user);
    }
  };

  useEffect(() => {
    let subscription: any = null;

    // Check active sessions and set the user
    const initAuth = async () => {
      try {
        console.log('Initializing auth...');
        // Get initial session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
        }
        
        console.log('Session:', session ? 'found' : 'not found');
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          console.log('Fetching user profile for:', session.user.id);
          await fetchUserProfile(session.user);
        } else {
          setUserProfile(null);
          setMerchantProfile(null);
        }
        
        console.log('Setting loading to false');
        setLoading(false);

        // Listen for auth changes
        const { data: { subscription: authSubscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
          console.log('Auth state changed:', _event);
          setSession(session);
          setUser(session?.user ?? null);
          
          if (session?.user) {
            await fetchUserProfile(session.user);
          } else {
            setUserProfile(null);
            setMerchantProfile(null);
          }
        });

        subscription = authSubscription;
      } catch (error) {
        console.error('Auth initialization error:', error);
        setLoading(false);
      }
    };

    initAuth();

    // Cleanup subscription on unmount
    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const value = {
    user,
    userProfile,
    merchantProfile,
    session,
    loading,
    isAdmin,
    isMerchant,
    isMerchantActive,
    canModify,
    openAuthModal,
    authModalOpen,
    authModalView,
    closeAuthModal,
    refreshUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
