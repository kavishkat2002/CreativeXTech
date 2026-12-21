"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabaseBrowserClient, getSupabaseClient, isLocalAdminMode } from "@/lib/supabase-client";
import { LayoutDashboard, FileText, Briefcase, Lightbulb, FolderKanban, LogOut, Mail, ShieldCheck, ShoppingBag, UserCheck, Users } from "lucide-react";

export function AdminClientLayout({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    let subscription: any;
    
    getSupabaseClient().then((client) => {
      client.auth.getSession().then(({ data: { session } }) => {
        setSession(session);
        setLoading(false);
      });

      const { data } = client.auth.onAuthStateChange((_event, session) => {
        setSession(session);
      });
      subscription = data.subscription;
    });

    return () => {
      if (subscription) subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoading(true);
    try {
      const client = await getSupabaseClient();
      const { data, error } = await client.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setAuthError(error.message);
      } else if (data?.session) {
        setSession(data.session);
      } else {
        setAuthError("Login failed: No session returned.");
      }
    } catch (err: any) {
      setAuthError(err?.message || "An unexpected error occurred.");
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    const client = await getSupabaseClient();
    await client.auth.signOut();
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "100px" }}>
        Loading Admin...
      </div>
    );
  }

  if (!session) {
    const isLocal = isLocalAdminMode();
    return (
      <div style={{ maxWidth: "420px", margin: "100px auto", padding: "40px", background: "#fff", color: "#111", border: "1px solid #ddd", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
        <h1 style={{ fontSize: "24px", marginBottom: "8px", fontWeight: "600", textAlign: "center" }}>Admin Login</h1>
        {isLocal && (
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#166534", padding: "10px 14px", borderRadius: "8px", fontSize: "13px", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px", lineHeight: "1.4" }}>
            <ShieldCheck size={18} style={{ flexShrink: 0 }} />
            <span><strong>Local Dev Mode:</strong> Enter any email and password to log in to your local admin workspace.</span>
          </div>
        )}
        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", fontWeight: "500" }}>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", color: "#111", background: "#fff" }}
            />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "6px", fontSize: "14px", fontWeight: "500" }}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", color: "#111", background: "#fff" }}
            />
          </div>
          {authError && <div style={{ color: "red", fontSize: "14px" }}>{authError}</div>}
          <button 
            type="submit" 
            style={{ padding: "12px", background: "#0b0c0b", color: "#fff", border: "none", borderRadius: "4px", fontWeight: "600", cursor: "pointer", marginTop: "8px" }}
          >
            Sign In
          </button>
        </form>
      </div>
    );
  }

  const navItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/blog", label: "Blog Articles", icon: FileText },
    { href: "/admin/services", label: "Services", icon: Briefcase },
    { href: "/admin/solutions", label: "Solutions", icon: Lightbulb },
    { href: "/admin/projects", label: "Projects", icon: FolderKanban },
    { href: "/admin/careers", label: "Careers & ATS", icon: UserCheck },
    { href: "/admin/store", label: "Store & XCard", icon: ShoppingBag },
    { href: "/admin/subscribers", label: "Subscribers", icon: Mail },
    { href: "/employee", label: "Employee & EMS Portal", icon: Users },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8f9fa", color: "#111" }}>
      {/* Sidebar */}
      <aside style={{ width: "260px", background: "#fff", borderRight: "1px solid #eaeaea", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px", borderBottom: "1px solid #eaeaea" }}>
          <strong style={{ fontSize: "18px", letterSpacing: "-0.02em" }}>Creativex Technology Admin</strong>
        </div>
        <nav style={{ padding: "16px", flex: 1, display: "flex", flexDirection: "column", gap: "4px" }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname?.startsWith(item.href));
            return (
              <Link 
                key={item.href} 
                href={item.href}
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  padding: "10px 14px", 
                  borderRadius: "6px",
                  background: isActive ? "#f0f0f0" : "transparent",
                  color: isActive ? "#000" : "#555",
                  fontWeight: isActive ? "600" : "500",
                  textDecoration: "none",
                  fontSize: "14px"
                }}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: "16px", borderTop: "1px solid #eaeaea" }}>
          {session?.user?.email && (
            <div style={{ fontSize: "12px", color: "#666", marginBottom: "12px", padding: "0 4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={session.user.email}>
              Logged in: <strong>{session.user.email}</strong>
            </div>
          )}
          <button 
            onClick={handleLogout}
            style={{ display: "flex", alignItems: "center", gap: "10px", width: "100%", padding: "10px 14px", background: "transparent", border: "none", color: "#666", cursor: "pointer", fontWeight: "500", textAlign: "left" }}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "40px", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
