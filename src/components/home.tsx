import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  BarChart3,
  Box,
  DollarSign,
  LineChart,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";

const Home = () => {
  // Mock data for dashboard
  const recentOrders = [
    {
      id: "ORD-001",
      customer: "John Doe",
      product: "Die-Cut Stickers",
      status: "Processing",
      amount: 89.99,
      date: "2023-06-15",
    },
    {
      id: "ORD-002",
      customer: "Jane Smith",
      product: "Kiss-Cut Stickers",
      status: "Shipped",
      amount: 124.5,
      date: "2023-06-14",
    },
    {
      id: "ORD-003",
      customer: "Mike Johnson",
      product: "Label Sheets",
      status: "Pending",
      amount: 67.25,
      date: "2023-06-14",
    },
    {
      id: "ORD-004",
      customer: "Sarah Williams",
      product: "Die-Cut Stickers",
      status: "Completed",
      amount: 45.75,
      date: "2023-06-13",
    },
  ];

  const pendingActions = [
    {
      id: "ACT-001",
      description: "Approve artwork for order #ORD-001",
      priority: "High",
    },
    {
      id: "ACT-002",
      description: "Process payment for order #ORD-003",
      priority: "Medium",
    },
    {
      id: "ACT-003",
      description: "Update shipping status for order #ORD-005",
      priority: "Low",
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50 bg-card border-r">
        <div className="flex h-16 items-center border-b px-6">
          <h2 className="text-lg font-semibold">StickerStudio Admin</h2>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid gap-1 px-2">
            <Button variant="ghost" className="justify-start" asChild>
              <a href="/" className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                Dashboard
              </a>
            </Button>
            <Button variant="ghost" className="justify-start" asChild>
              <a href="/orders" className="flex items-center gap-2">
                <ShoppingCart className="h-4 w-4" />
                Order Management
              </a>
            </Button>
            <Button variant="ghost" className="justify-start" asChild>
              <a href="/products" className="flex items-center gap-2">
                <Package className="h-4 w-4" />
                Product Configuration
              </a>
            </Button>
            <Button variant="ghost" className="justify-start" asChild>
              <a href="/users" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                User Management
              </a>
            </Button>
            <Button variant="ghost" className="justify-start" asChild>
              <a href="/analytics" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </a>
            </Button>
          </nav>
        </div>
        <div className="border-t p-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="font-medium text-sm">AS</span>
            </div>
            <div>
              <p className="text-sm font-medium">Admin User</p>
              <p className="text-xs text-muted-foreground">
                admin@stickerstudio.eu
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 md:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b bg-background">
          <div className="flex h-16 items-center gap-4 px-4 md:px-6">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" size="sm">
                <span className="sr-only">Notifications</span>
                <span className="relative">
                  <Box className="h-4 w-4" />
                  <span className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                    3
                  </span>
                </span>
              </Button>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="grid gap-6 p-4 md:p-6">
          {/* Overview Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,284</div>
                <p className="text-xs text-muted-foreground">
                  +12% from last month
                </p>
                <div className="mt-4 h-1">
                  <Progress value={75} className="h-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  <div className="text-2xl font-bold">24,567.99</div>
                </div>
                <p className="text-xs text-muted-foreground">
                  +18% from last month
                </p>
                <div className="mt-4 h-1">
                  <Progress value={85} className="h-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">573</div>
                <p className="text-xs text-muted-foreground">
                  +5% from last month
                </p>
                <div className="mt-4 h-1">
                  <Progress value={60} className="h-1" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">42</div>
                <p className="text-xs text-muted-foreground">
                  -8% from last month
                </p>
                <div className="mt-4 h-1">
                  <Progress value={35} className="h-1" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Overview of recent orders and pending actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="orders">
                <TabsList className="mb-4">
                  <TabsTrigger value="orders">Recent Orders</TabsTrigger>
                  <TabsTrigger value="actions">Pending Actions</TabsTrigger>
                </TabsList>
                <TabsContent value="orders">
                  <div className="rounded-md border">
                    <div className="grid grid-cols-6 gap-2 border-b p-3 font-medium">
                      <div>Order ID</div>
                      <div>Customer</div>
                      <div>Product</div>
                      <div>Status</div>
                      <div>Amount</div>
                      <div>Date</div>
                    </div>
                    {recentOrders.map((order) => (
                      <div
                        key={order.id}
                        className="grid grid-cols-6 gap-2 border-b p-3 text-sm"
                      >
                        <div className="font-medium">{order.id}</div>
                        <div>{order.customer}</div>
                        <div>{order.product}</div>
                        <div>
                          <Badge
                            variant={
                              order.status === "Completed"
                                ? "default"
                                : order.status === "Shipped"
                                  ? "secondary"
                                  : order.status === "Processing"
                                    ? "outline"
                                    : "destructive"
                            }
                          >
                            {order.status}
                          </Badge>
                        </div>
                        <div>${order.amount.toFixed(2)}</div>
                        <div>{order.date}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button variant="outline" size="sm" asChild>
                      <a href="/orders">View All Orders</a>
                    </Button>
                  </div>
                </TabsContent>
                <TabsContent value="actions">
                  <div className="rounded-md border">
                    <div className="grid grid-cols-3 gap-2 border-b p-3 font-medium">
                      <div>ID</div>
                      <div>Description</div>
                      <div>Priority</div>
                    </div>
                    {pendingActions.map((action) => (
                      <div
                        key={action.id}
                        className="grid grid-cols-3 gap-2 border-b p-3 text-sm"
                      >
                        <div className="font-medium">{action.id}</div>
                        <div>{action.description}</div>
                        <div>
                          <Badge
                            variant={
                              action.priority === "High"
                                ? "destructive"
                                : action.priority === "Medium"
                                  ? "default"
                                  : "outline"
                            }
                          >
                            {action.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <Button variant="outline" size="sm">
                      View All Actions
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Revenue Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>
                Monthly revenue breakdown for the current year
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full bg-muted/20 flex items-center justify-center">
                <p className="text-muted-foreground">
                  Revenue chart placeholder
                </p>
                {/* In a real implementation, you would use Recharts here */}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Home;
