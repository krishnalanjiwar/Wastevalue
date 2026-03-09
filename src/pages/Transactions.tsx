import { useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Filter, 
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  ExternalLink,
  ArrowUpDown
} from "lucide-react";
import { cn } from "@/lib/utils";

const transactions = [
  {
    id: "TXN-001",
    date: "2025-12-28",
    wasteType: "Steel Scrap",
    quantity: "2,500 kg",
    producer: "AutoTech Industries",
    consumer: "MetalWorks Corp",
    status: "completed",
    amount: "$12,500",
    carbonSaved: "1.8 tons"
  },
  {
    id: "TXN-002",
    date: "2025-12-27",
    wasteType: "Chemical Solvents",
    quantity: "500 L",
    producer: "ChemPro Ltd",
    consumer: "CleanChem Solutions",
    status: "completed",
    amount: "$8,200",
    carbonSaved: "0.9 tons"
  },
  {
    id: "TXN-003",
    date: "2025-12-26",
    wasteType: "Organic Waste",
    quantity: "10,000 kg",
    producer: "FoodCo Processing",
    consumer: "GreenEnergy Biogas",
    status: "pending",
    amount: "$5,500",
    carbonSaved: "3.2 tons"
  },
  {
    id: "TXN-004",
    date: "2025-12-25",
    wasteType: "Plastic Pellets",
    quantity: "1,800 kg",
    producer: "PackagePro Inc",
    consumer: "RecycleTech",
    status: "completed",
    amount: "$4,100",
    carbonSaved: "1.1 tons"
  },
  {
    id: "TXN-005",
    date: "2025-12-24",
    wasteType: "Electronic Waste",
    quantity: "750 kg",
    producer: "TechHub Corp",
    consumer: "E-Waste Solutions",
    status: "failed",
    amount: "$6,800",
    carbonSaved: "0.5 tons"
  },
  {
    id: "TXN-006",
    date: "2025-12-23",
    wasteType: "Textile Waste",
    quantity: "3,200 kg",
    producer: "FashionWorks",
    consumer: "EcoFiber Ltd",
    status: "completed",
    amount: "$7,400",
    carbonSaved: "2.1 tons"
  },
];

const statusConfig = {
  completed: { label: "Completed", icon: CheckCircle2, className: "bg-primary/10 text-primary border-primary/20" },
  pending: { label: "Pending", icon: Clock, className: "bg-chart-4/10 text-chart-4 border-chart-4/20" },
  failed: { label: "Failed", icon: XCircle, className: "bg-destructive/10 text-destructive border-destructive/20" },
};

const Transactions = () => {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const exportToCSV = () => {
    const headers = ["Transaction ID", "Date", "Waste Type", "Quantity", "Producer", "Consumer", "Status", "Amount", "Carbon Saved"];
    const csvContent = [
      headers.join(","),
      ...transactions.map(tx => [
        tx.id,
        tx.date,
        `"${tx.wasteType}"`,
        `"${tx.quantity}"`,
        `"${tx.producer}"`,
        `"${tx.consumer}"`,
        tx.status,
        `"${tx.amount}"`,
        `"${tx.carbonSaved}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const filteredTransactions = activeFilter === "all" 
    ? transactions 
    : transactions.filter(t => t.status === activeFilter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Transactions</h1>
            <p className="text-muted-foreground">
              Track and manage all your waste exchange transactions
            </p>
          </div>
          <Button variant="hero" onClick={exportToCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Total Transactions</p>
              <p className="text-2xl font-bold text-foreground mt-1">1,248</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-foreground mt-1">$2.4M</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Success Rate</p>
              <p className="text-2xl font-bold text-primary mt-1">94.2%</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">Pending</p>
              <p className="text-2xl font-bold text-chart-4 mt-1">23</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="w-full h-12 pl-12 pr-4 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30"
            />
          </div>
          <div className="flex gap-2">
            {["all", "completed", "pending", "failed"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize",
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions Table */}
        <Card className="bg-card border-border overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                      <div className="flex items-center gap-1">
                        Transaction ID <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Waste Type</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Quantity</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Producer → Consumer</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Carbon Saved</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((tx) => {
                    const status = statusConfig[tx.status as keyof typeof statusConfig];
                    return (
                      <tr key={tx.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                        <td className="p-4">
                          <span className="font-mono text-sm text-foreground">{tx.id}</span>
                        </td>
                        <td className="p-4 text-sm text-muted-foreground">{tx.date}</td>
                        <td className="p-4">
                          <span className="font-medium text-foreground">{tx.wasteType}</span>
                        </td>
                        <td className="p-4 text-sm text-foreground">{tx.quantity}</td>
                        <td className="p-4">
                          <div className="text-sm">
                            <span className="text-muted-foreground">{tx.producer}</span>
                            <span className="text-muted-foreground mx-2">→</span>
                            <span className="text-foreground">{tx.consumer}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={cn("gap-1", status.className)}>
                            <status.icon className="w-3 h-3" />
                            {status.label}
                          </Badge>
                        </td>
                        <td className="p-4 font-medium text-foreground">{tx.amount}</td>
                        <td className="p-4">
                          <span className="text-primary font-medium">{tx.carbonSaved}</span>
                        </td>
                        <td className="p-4">
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Transactions;
