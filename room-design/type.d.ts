interface AuthState {
  IsSignedIn: boolean;
  userName: string | null;
  userId : string | null;
}

type AuthContext = {
    IsSignedIn: boolean;
    userName: string | null;
    userId : string | null;
    refreshAuth: () => Promise<boolean>;
    signIn: () => Promise<boolean>;
    signOut: () => Promise<boolean>;

};