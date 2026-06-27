import DashboardStats from "../components/DashboardStats";
import RevenueChart from "../components/RevenueChart";
import RecentOrders from "../components/RecentOrders";
import TopProducts from "../components/TopProducts";
import QuickActions from "../components/QuickActions";

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      <DashboardStats />

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="lg:col-span-2">
          <RevenueChart />
        </div>

        <RecentOrders />

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <TopProducts />

        <QuickActions />

      </div>

    </div>
  );
}