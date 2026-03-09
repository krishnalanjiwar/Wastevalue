import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Leaf, 
  Recycle, 
  DollarSign, 
  TrendingUp, 
  Factory, 
  Droplets,
  Zap,
  Target,
  Award,
  ArrowUp,
  ArrowDown
} from "lucide-react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const monthlyData = [
  { month: "Jul", wasteReused: 120, co2Reduced: 45, costSavings: 8500 },
  { month: "Aug", wasteReused: 180, co2Reduced: 62, costSavings: 12000 },
  { month: "Sep", wasteReused: 220, co2Reduced: 78, costSavings: 15500 },
  { month: "Oct", wasteReused: 280, co2Reduced: 95, costSavings: 19200 },
  { month: "Nov", wasteReused: 350, co2Reduced: 118, costSavings: 24000 },
  { month: "Dec", wasteReused: 420, co2Reduced: 142, costSavings: 28500 },
];

const wasteBreakdown = [
  { name: "Metal Scraps", value: 35, color: "hsl(173, 58%, 26%)" },
  { name: "Plastic Waste", value: 25, color: "hsl(160, 60%, 45%)" },
  { name: "Chemical Byproducts", value: 20, color: "hsl(200, 80%, 50%)" },
  { name: "Organic Waste", value: 12, color: "hsl(38, 92%, 50%)" },
  { name: "Other", value: 8, color: "hsl(200, 15%, 45%)" },
];

const sdgGoals = [
  { goal: "SDG 12", name: "Responsible Consumption", progress: 78 },
  { goal: "SDG 13", name: "Climate Action", progress: 65 },
  { goal: "SDG 9", name: "Industry Innovation", progress: 82 },
];

const Impact = () => {
  const stats = [
    {
      title: "Total Waste Reused",
      value: "1,570",
      unit: "tons",
      change: "+18.5%",
      trend: "up",
      icon: Recycle,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "CO₂ Emissions Reduced",
      value: "540",
      unit: "tons",
      change: "+22.3%",
      trend: "up",
      icon: Leaf,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Cost Savings",
      value: "$107.7K",
      unit: "",
      change: "+15.8%",
      trend: "up",
      icon: DollarSign,
      color: "text-info",
      bgColor: "bg-info/10",
    },
    {
      title: "Water Saved",
      value: "2.4M",
      unit: "liters",
      change: "+12.1%",
      trend: "up",
      icon: Droplets,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Impact Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Track your sustainability metrics and environmental impact
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-success/10 text-success border-success/20 gap-1">
              <Award className="w-3 h-3" />
              Top 10% Contributor
            </Badge>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="relative overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <span className="text-2xl font-bold">{stat.value}</span>
                      <span className="text-sm text-muted-foreground">{stat.unit}</span>
                    </div>
                    <div className={`flex items-center gap-1 mt-2 text-sm ${
                      stat.trend === "up" ? "text-success" : "text-destructive"
                    }`}>
                      {stat.trend === "up" ? (
                        <ArrowUp className="w-3 h-3" />
                      ) : (
                        <ArrowDown className="w-3 h-3" />
                      )}
                      <span>{stat.change} vs last month</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Waste Reused Trend */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Waste Reused Over Time
              </CardTitle>
              <CardDescription>Monthly waste diversion in tons</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(173, 58%, 26%)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(173, 58%, 26%)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Area
                      type="monotone"
                      dataKey="wasteReused"
                      stroke="hsl(173, 58%, 26%)"
                      strokeWidth={2}
                      fill="url(#wasteGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Waste Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Factory className="w-5 h-5 text-primary" />
                Waste by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={wasteBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {wasteBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {wasteBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-muted-foreground">{item.name}</span>
                    </div>
                    <span className="font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* CO2 & Cost Savings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-success" />
                CO₂ Reduction & Cost Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-xs" />
                    <YAxis yAxisId="left" className="text-xs" />
                    <YAxis yAxisId="right" orientation="right" className="text-xs" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Legend />
                    <Bar yAxisId="left" dataKey="co2Reduced" fill="hsl(160, 60%, 45%)" radius={[4, 4, 0, 0]} name="CO₂ Reduced (tons)" />
                    <Bar yAxisId="right" dataKey="costSavings" fill="hsl(200, 80%, 50%)" radius={[4, 4, 0, 0]} name="Cost Savings ($)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* SDG Alignment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                SDG Goal Alignment
              </CardTitle>
              <CardDescription>Your contribution to UN Sustainable Development Goals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {sdgGoals.map((goal) => (
                <div key={goal.goal}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <Badge variant="outline" className="mb-1">{goal.goal}</Badge>
                      <p className="text-sm font-medium">{goal.name}</p>
                    </div>
                    <span className="text-2xl font-bold text-primary">{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                </div>
              ))}

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">Energy Equivalent Saved</p>
                      <p className="text-xs text-muted-foreground">Powering 234 homes for a year</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Impact;
