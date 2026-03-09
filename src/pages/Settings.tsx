import { useState } from "react";
import { useTheme } from "next-themes";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Building2, 
  Bell, 
  Shield, 
  Palette,
  Globe,
  Key,
  CreditCard,
  Mail,
  Smartphone,
  Save,
  Upload
} from "lucide-react";
import { cn } from "@/lib/utils";

const settingsTabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "company", label: "Company", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "preferences", label: "Preferences", icon: Palette },
  { id: "billing", label: "Billing", icon: CreditCard },
];

type RoleType = "producer" | "consumer" | "both";

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("profile");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [matchAlerts, setMatchAlerts] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);
  const [companyRole, setCompanyRole] = useState<RoleType>("producer");

  const handleThemeChange = (checked: boolean) => {
    setTheme(checked ? "dark" : "light");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Settings Tabs */}
          <div className="lg:w-64 flex-shrink-0">
            <Card className="bg-card border-border">
              <CardContent className="p-2">
                {settingsTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all",
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Settings Content */}
          <div className="flex-1 space-y-6">
            {activeTab === "profile" && (
              <>
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="text-foreground">Profile Information</CardTitle>
                    <CardDescription>Update your personal details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-10 h-10 text-primary" />
                      </div>
                      <div>
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Photo
                        </Button>
                        <p className="text-xs text-muted-foreground mt-2">JPG, PNG up to 5MB</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">First Name</label>
                        <input
                          type="text"
                          defaultValue="John"
                          className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Last Name</label>
                        <input
                          type="text"
                          defaultValue="Doe"
                          className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Email</label>
                        <input
                          type="email"
                          defaultValue="john.doe@company.com"
                          className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground block mb-2">Phone</label>
                        <input
                          type="tel"
                          defaultValue="+1 (555) 123-4567"
                          className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button variant="hero">
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {activeTab === "company" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Company Information</CardTitle>
                  <CardDescription>Manage your organization details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Company Name</label>
                    <input
                      type="text"
                      defaultValue="EcoTech Industries"
                      className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Industry Type</label>
                    <select className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20">
                      <option>Manufacturing</option>
                      <option>Construction</option>
                      <option>Chemical</option>
                      <option>Agriculture</option>
                      <option>Technology</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">Role</label>
                    <div className="flex flex-wrap gap-4">
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-4 py-2 cursor-pointer transition-all",
                          companyRole === "producer" 
                            ? "bg-primary/10 text-primary border-primary/20" 
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                        onClick={() => setCompanyRole("producer")}
                      >
                        Waste Producer
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-4 py-2 cursor-pointer transition-all",
                          companyRole === "consumer" 
                            ? "bg-primary/10 text-primary border-primary/20" 
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                        onClick={() => setCompanyRole("consumer")}
                      >
                        Waste Consumer
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={cn(
                          "px-4 py-2 cursor-pointer transition-all",
                          companyRole === "both" 
                            ? "bg-primary/10 text-primary border-primary/20" 
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                        onClick={() => setCompanyRole("both")}
                      >
                        Both
                      </Badge>
                    </div>
                  </div>
                  <div className="flex justify-end pt-4">
                    <Button variant="hero">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Notification Preferences</CardTitle>
                  <CardDescription>Choose how you want to be notified</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates via email</p>
                      </div>
                    </div>
                    <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
                        <Smartphone className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">SMS Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates via text message</p>
                      </div>
                    </div>
                    <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                        <Bell className="w-5 h-5 text-chart-3" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Match Alerts</p>
                        <p className="text-sm text-muted-foreground">Get notified when AI finds a match</p>
                      </div>
                    </div>
                    <Switch checked={matchAlerts} onCheckedChange={setMatchAlerts} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-chart-4" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Weekly Reports</p>
                        <p className="text-sm text-muted-foreground">Receive weekly sustainability reports</p>
                      </div>
                    </div>
                    <Switch checked={weeklyReports} onCheckedChange={setWeeklyReports} />
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "security" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Security Settings</CardTitle>
                  <CardDescription>Manage your account security</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Key className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Password</p>
                          <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
                        </div>
                      </div>
                      <Button variant="outline">Change Password</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
                          <Shield className="w-5 h-5 text-chart-2" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                        Disabled
                      </Badge>
                    </div>
                    <Button variant="outline" className="mt-4">Enable 2FA</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "preferences" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">App Preferences</CardTitle>
                  <CardDescription>Customize your experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Palette className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Dark Mode</p>
                        <p className="text-sm text-muted-foreground">Toggle between light and dark theme</p>
                      </div>
                    </div>
                    <Switch checked={theme === "dark"} onCheckedChange={handleThemeChange} />
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-chart-2/10 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Language</p>
                        <p className="text-sm text-muted-foreground">Select your preferred language</p>
                      </div>
                    </div>
                    <select className="w-full h-10 px-4 rounded-lg bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20">
                      <option>English (US)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "billing" && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Billing & Subscription</CardTitle>
                  <CardDescription>Manage your subscription and payment methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <Badge className="bg-primary text-primary-foreground mb-2">Enterprise Plan</Badge>
                        <p className="text-2xl font-bold text-foreground">$499/month</p>
                      </div>
                      <Button variant="outline">Upgrade Plan</Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Unlimited waste listings • Priority AI matching • Advanced analytics • Dedicated support
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-muted/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Payment Method</p>
                          <p className="text-sm text-muted-foreground">Visa ending in 4242</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Update</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
