import { useState, useMemo } from "react";
import { format, subMonths, startOfMonth } from "date-fns";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity,
  Download,
  Calendar,
  Filter,
  ChevronDown
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

type DateRange = "3months" | "6months" | "12months";

const generateMonthlyData = (months: number) => {
  const data = [];
  const now = new Date();
  
  for (let i = months - 1; i >= 0; i--) {
    const date = subMonths(startOfMonth(now), i);
    const monthLabel = format(date, "MMM");
    const yearLabel = format(date, "yyyy");
    
    // Generate realistic-looking data with some variation
    const baseWaste = 2000 + (months - i) * 400 + Math.floor(Math.random() * 500);
    const baseCarbon = Math.floor(baseWaste * 0.75);
    const baseSavings = Math.floor(baseWaste * 1.8);
    
    data.push({
      month: monthLabel,
      fullDate: `${monthLabel} ${yearLabel}`,
      waste: baseWaste,
      carbon: baseCarbon,
      savings: baseSavings,
    });
  }
  
  return data;
};

const industryData = [
  { name: "Manufacturing", value: 35, color: "hsl(var(--primary))" },
  { name: "Construction", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Agriculture", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Chemical", value: 15, color: "hsl(var(--chart-4))" },
  { name: "Others", value: 5, color: "hsl(var(--chart-5))" },
];

const regionalData = [
  { region: "North", diverted: 4500, potential: 6000 },
  { region: "South", diverted: 3800, potential: 5200 },
  { region: "East", diverted: 2900, potential: 4100 },
  { region: "West", diverted: 3200, potential: 4800 },
  { region: "Central", diverted: 2100, potential: 3500 },
];

const Analytics = () => {
  const [dateRange, setDateRange] = useState<DateRange>("6months");
  
  const monthlyData = useMemo(() => {
    const months = dateRange === "3months" ? 3 : dateRange === "6months" ? 6 : 12;
    return generateMonthlyData(months);
  }, [dateRange]);

  const dateRangeLabels: Record<DateRange, string> = {
    "3months": "Last 3 Months",
    "6months": "Last 6 Months", 
    "12months": "Last 12 Months",
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
            <p className="text-muted-foreground">
              Deep insights into your sustainability performance and trends
            </p>
          </div>
          <div className="flex gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  {dateRangeLabels[dateRange]}
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setDateRange("3months")}>
                  Last 3 Months
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateRange("6months")}>
                  Last 6 Months
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDateRange("12months")}>
                  Last 12 Months
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="hero">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Waste Diversion Rate</p>
                  <p className="text-3xl font-bold text-foreground mt-1">78.5%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
              </div>
              <p className="text-sm text-primary mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +5.2% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Match Success Rate</p>
                  <p className="text-3xl font-bold text-foreground mt-1">92.3%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-chart-2" />
                </div>
              </div>
              <p className="text-sm text-primary mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +2.8% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Processing Time</p>
                  <p className="text-3xl font-bold text-foreground mt-1">2.4 days</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-chart-3" />
                </div>
              </div>
              <p className="text-sm text-destructive mt-2 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" /> +0.3 days from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">ESG Compliance</p>
                  <p className="text-3xl font-bold text-foreground mt-1">96.7%</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-chart-4/10 flex items-center justify-center">
                  <PieChart className="w-6 h-6 text-chart-4" />
                </div>
              </div>
              <p className="text-sm text-primary mt-2 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +1.2% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Trend Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Sustainability Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorWaste" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorCarbon" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="waste" 
                      stroke="hsl(var(--primary))" 
                      fillOpacity={1} 
                      fill="url(#colorWaste)" 
                      name="Waste Diverted (tons)"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="carbon" 
                      stroke="hsl(var(--chart-2))" 
                      fillOpacity={1} 
                      fill="url(#colorCarbon)" 
                      name="Carbon Saved (tons)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Industry Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={industryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {industryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--card))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px"
                      }} 
                    />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Regional Performance */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Regional Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={regionalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="region" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: "hsl(var(--card))", 
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px"
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="diverted" name="Waste Diverted" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="potential" name="Potential Capacity" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
