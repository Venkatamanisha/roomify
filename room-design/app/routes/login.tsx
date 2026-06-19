import { useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../../Components/Navbar";
import { LogIn, UserPlus, ArrowRight } from "lucide-react";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login/signup
    const userData = { 
      name: name, 
      email: email 
    };
    localStorage.setItem("user", JSON.stringify(userData));
    navigate("/dashboard");
    window.location.reload(); // Ensure Navbar updates immediately
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-zinc-200 overflow-hidden">
          <div className="p-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-serif text-black mb-2">
                {isLogin ? "Welcome Back" : "Join StyleFit 3D"}
              </h2>
              <p className="text-zinc-500">
                {isLogin 
                  ? "Access your virtual wardrobe and try-ons" 
                  : "Create an account to start your style journey"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">Full Name</label>
                <input 
                  type="text" 
                  required 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="name@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700">Password</label>
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>

              <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-[#EA580C] transition-colors flex items-center justify-center space-x-2">
                <span>{isLogin ? "Login" : "Create Account"}</span>
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="mt-8 text-center">
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-zinc-600 hover:text-primary transition-colors text-sm font-medium"
              >
                {isLogin 
                  ? "Don't have an account? Sign up" 
                  : "Already have an account? Login"}
              </button>
            </div>
          </div>
          
          <div className="bg-zinc-50 p-6 border-t border-zinc-100 flex items-center justify-center space-x-6">
            <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono uppercase tracking-widest">
              <LogIn size={14} />
              <span>Secure Login</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono uppercase tracking-widest">
              <UserPlus size={14} />
              <span>Easy Setup</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
