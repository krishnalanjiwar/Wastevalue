import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import WasteCard from "@/components/dashboard/WasteCard";
import ImpactChart from "@/components/dashboard/ImpactChart";
import CategoryChart from "@/components/dashboard/CategoryChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import ESGScore from "@/components/dashboard/ESGScore";
import { impactMetrics } from "@/lib/mockData";
import { Recycle, Leaf, DollarSign, Zap, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type WasteListing = Tables<"waste_listings">;

const Dashboard = () => {
  const navigate = useNavigate();
  const [listings, setListings] = useState<WasteListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const { data, error } = await supabase
          .from("waste_listings")
          .select("*")
          .eq("status", "available")
          .order("created_at", { ascending: false })
          .limit(3);

        if (error) throw error;
        setListings(data || []);
      } catch (error) {
        console.error("Error fetching listings:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchListings();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
          <p className="text-muted-foreground">
            Monitor your waste-to-value impact and sustainability metrics
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Waste Diverted"
            value={`${(impactMetrics.totalWasteDiverted / 1000).toFixed(1)}K tons`}
            icon={Recycle}
            trend={{ value: 12.5, isPositive: true }}
            variant="primary"
          />
          <StatCard
            title="Carbon Emissions Saved"
            value={`${(impactMetrics.carbonSaved / 1000).toFixed(1)}K tons`}
            icon={Leaf}
            trend={{ value: 8.2, isPositive: true }}
            variant="success"
          />
          <StatCard
            title="Cost Savings"
            value={`$${(impactMetrics.costSavings / 1000).toFixed(0)}K`}
            icon={DollarSign}
            trend={{ value: 15.3, isPositive: true }}
          />
          <StatCard
            title="Active Matches"
            value={impactMetrics.activeMatches}
            icon={Zap}
            subtitle="This month"
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ImpactChart />
          </div>
          <CategoryChart />
        </div>

        {/* Bottom Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentTransactions />
          </div>
          <ESGScore />
        </div>

        {/* Available Waste Listings */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Available Waste Listings</h2>
              <p className="text-sm text-muted-foreground">AI-matched opportunities for your industry</p>
            </div>
            <button 
              className="text-sm text-primary font-medium hover:underline"
              onClick={() => navigate("/dashboard/marketplace")}
            >
              View All Listings →
            </button>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : listings.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No listings available yet
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map((item) => (
                <WasteCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
