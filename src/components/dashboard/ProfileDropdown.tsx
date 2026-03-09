import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  User,
  Building2,
  Package,
  BarChart3,
  Shield,
  HelpCircle,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  {
    icon: User,
    label: "My Profile",
    description: "View and edit personal details",
    path: "/dashboard/profile",
  },
  {
    icon: Building2,
    label: "Organization Details",
    description: "Factory & compliance info",
    path: "/dashboard/organization",
  },
  {
    icon: Package,
    label: "Add Byproducts to Sell",
    description: "List materials for resale",
    path: "/dashboard/add-byproduct",
  },
  {
    icon: BarChart3,
    label: "Impact Dashboard",
    description: "Sustainability metrics",
    path: "/dashboard/impact",
  },
  {
    icon: Shield,
    label: "Security Settings",
    description: "Password & 2FA",
    path: "/dashboard/security",
  },
  {
    icon: HelpCircle,
    label: "Help & Support",
    description: "FAQs & contact",
    path: "/dashboard/help",
  },
];

const ProfileDropdown = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ email?: string; name?: string } | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          email: session.user.email,
          name: session.user.user_metadata?.full_name || "User",
        });
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          setUser({
            email: session.user.email,
            name: session.user.user_metadata?.full_name || "User",
          });
        } else {
          setUser(null);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Error signing out");
    } else {
      toast.success("Signed out successfully");
      navigate("/");
    }
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 p-1 pr-3 rounded-full bg-muted/50 hover:bg-muted transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
          <div className="w-9 h-9 rounded-full gradient-accent flex items-center justify-center">
            <User className="w-4 h-4 text-accent-foreground" />
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-sm font-medium text-foreground leading-none">
              {user?.name || "Guest"}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[120px]">
              {user?.email || "Not signed in"}
            </p>
          </div>
          <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent 
        className="w-72 bg-card border border-border shadow-xl rounded-xl p-2" 
        align="end" 
        sideOffset={8}
      >
        {/* Header */}
        <DropdownMenuLabel className="px-3 py-2">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full gradient-accent flex items-center justify-center">
              <User className="w-5 h-5 text-accent-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">
                {user?.name || "Guest User"}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email || "Not signed in"}
              </p>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="my-2" />

        {/* Menu Items */}
        <DropdownMenuGroup>
          {menuItems.map((item, index) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <DropdownMenuItem asChild className="cursor-pointer">
                <Link
                  to={item.path}
                  className="flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors duration-150 w-full"
                >
                  <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      {item.label}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </DropdownMenuItem>
            </motion.div>
          ))}
        </DropdownMenuGroup>

        <DropdownMenuSeparator className="my-2" />

        {/* Logout */}
        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-destructive/10 text-destructive cursor-pointer transition-colors duration-150"
        >
          <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center">
            <LogOut className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium">Logout</p>
            <p className="text-xs opacity-70">Sign out of your account</p>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
