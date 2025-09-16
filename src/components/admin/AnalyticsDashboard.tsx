import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  LineChart,
  PieChart,
  Download,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Users,
  ShoppingBag,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const AnalyticsDashboard = () => {
  // Mock data for charts and metrics
  const revenueData = {
    total: 24680,
    percentageChange: 12.5,
    isPositive: true,
  };

  const ordersData = {
    total: 342,
    percentageChange: 8.2,
    isPositive: true,
  };

  const customersData = {
    total: 189,
    percentageChange: -3.1,
    isPositive: false,
  };

  const paymentStatusData = [
    { status: "Paid", percentage: 68, color: "bg-green-500" },
    { status: "Pending", percentage: 24, color: "bg-yellow-500" },
    { status: "Failed", percentage: 8, color: "bg-red-500" },
  ];

  const popularProducts = [
    { name: "Die-Cut Vinyl Stickers", sales: 142, revenue: 3560 },
    { name: "Kiss-Cut Matte Stickers", sales: 98, revenue: 2450 },
    { name: "Holographic Stickers", sales: 76, revenue: 2280 },
    { name: "Clear Vinyl Labels", sales: 64, revenue: 1920 },
  ];

  return (
    <div className="bg-background p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 Days
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Revenue
                </p>
                <h3 className="text-2xl font-bold mt-1">
                  ${revenueData.total.toLocaleString()}
                </h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {revenueData.isPositive ? (
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
              )}
              <span
                className={`text-sm ${revenueData.isPositive ? "text-green-500" : "text-red-500"}`}
              >
                {revenueData.percentageChange}%
              </span>
              <span className="text-sm text-muted-foreground ml-1">
                from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Orders
                </p>
                <h3 className="text-2xl font-bold mt-1">{ordersData.total}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {ordersData.isPositive ? (
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
              )}
              <span
                className={`text-sm ${ordersData.isPositive ? "text-green-500" : "text-red-500"}`}
              >
                {ordersData.percentageChange}%
              </span>
              <span className="text-sm text-muted-foreground ml-1">
                from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Customers
                </p>
                <h3 className="text-2xl font-bold mt-1">
                  {customersData.total}
                </h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              {customersData.isPositive ? (
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
              )}
              <span
                className={`text-sm ${customersData.isPositive ? "text-green-500" : "text-red-500"}`}
              >
                {Math.abs(customersData.percentageChange)}%
              </span>
              <span className="text-sm text-muted-foreground ml-1">
                from last month
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue breakdown</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-80 flex items-center justify-center border-b pb-4">
              {/* Placeholder for actual chart */}
              <div className="flex items-center justify-center w-full h-full bg-muted/20 rounded-md">
                <LineChart className="h-8 w-8 text-muted-foreground" />
                <span className="ml-2 text-muted-foreground">
                  Revenue Chart
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Gross Revenue
                </p>
                <p className="text-xl font-bold">$28,450</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Refunds
                </p>
                <p className="text-xl font-bold">$3,770</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Net Revenue
                </p>
                <p className="text-xl font-bold">$24,680</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Product Type</CardTitle>
            <CardDescription>
              Distribution of sales across product categories
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="h-80 flex items-center justify-center border-b pb-4">
              {/* Placeholder for actual chart */}
              <div className="flex items-center justify-center w-full h-full bg-muted/20 rounded-md">
                <PieChart className="h-8 w-8 text-muted-foreground" />
                <span className="ml-2 text-muted-foreground">
                  Product Distribution Chart
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Best Seller
                </p>
                <p className="text-xl font-bold">Die-Cut Stickers</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Growth Product
                </p>
                <p className="text-xl font-bold">Holographic</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Payment Status</CardTitle>
            <CardDescription>Distribution of payment statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {paymentStatusData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.status}</span>
                    <span className="text-sm font-medium">
                      {item.percentage}%
                    </span>
                  </div>
                  <Progress value={item.percentage} className={item.color} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Popular Products</CardTitle>
            <CardDescription>Best selling products by revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-auto">
              <table className="w-full caption-bottom text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="h-10 px-2 text-left font-medium text-muted-foreground">
                      Product
                    </th>
                    <th className="h-10 px-2 text-left font-medium text-muted-foreground">
                      Sales
                    </th>
                    <th className="h-10 px-2 text-left font-medium text-muted-foreground">
                      Revenue
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {popularProducts.map((product, index) => (
                    <tr
                      key={index}
                      className="border-b transition-colors hover:bg-muted/50"
                    >
                      <td className="p-2">{product.name}</td>
                      <td className="p-2">{product.sales}</td>
                      <td className="p-2">${product.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reports Section */}
      <Card>
        <CardHeader>
          <CardTitle>Reports</CardTitle>
          <CardDescription>
            Generate and download business reports
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="sales">
            <TabsList className="mb-4">
              <TabsTrigger value="sales">Sales Reports</TabsTrigger>
              <TabsTrigger value="payments">Payment Reports</TabsTrigger>
              <TabsTrigger value="inventory">Inventory Reports</TabsTrigger>
            </TabsList>
            <TabsContent value="sales" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart className="h-4 w-4 mr-2" />
                  Monthly Sales Summary
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <LineChart className="h-4 w-4 mr-2" />
                  Sales Trends Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <PieChart className="h-4 w-4 mr-2" />
                  Product Category Analysis
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="payments" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="w-full justify-start">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Payment Processing Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <ArrowDownRight className="h-4 w-4 mr-2" />
                  Refunds Summary
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Monthly Financial Statement
                </Button>
              </div>
            </TabsContent>
            <TabsContent value="inventory" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Material Usage Report
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Customer Order Patterns
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Stock Level Analysis
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsDashboard;
