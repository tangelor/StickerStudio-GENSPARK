import React, { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Edit,
  Eye,
  MoreHorizontal,
  ArrowUpDown,
  Kanban,
  List,
  FileText,
  Calculator,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import OrderDetails from "./OrderDetails";

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  date: string;
  total: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  paymentStatus: "paid" | "unpaid" | "refunded";
  items: number;
  dimensions?: {
    width: number; // in cm
    height: number; // in cm
  };
}

const OrderManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "kanban">("table");

  // Mock data for demonstration with cm dimensions
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "1",
      orderNumber: "ORD-001",
      customerName: "John Doe",
      date: "2023-06-15",
      total: 125.99,
      status: "pending",
      paymentStatus: "unpaid",
      items: 3,
      dimensions: { width: 5, height: 5 },
    },
    {
      id: "2",
      orderNumber: "ORD-002",
      customerName: "Jane Smith",
      date: "2023-06-14",
      total: 75.5,
      status: "processing",
      paymentStatus: "paid",
      items: 2,
      dimensions: { width: 7.5, height: 7.5 },
    },
    {
      id: "3",
      orderNumber: "ORD-003",
      customerName: "Robert Johnson",
      date: "2023-06-13",
      total: 210.25,
      status: "completed",
      paymentStatus: "paid",
      items: 5,
      dimensions: { width: 10, height: 15 },
    },
    {
      id: "4",
      orderNumber: "ORD-004",
      customerName: "Emily Davis",
      date: "2023-06-12",
      total: 45.0,
      status: "cancelled",
      paymentStatus: "refunded",
      items: 1,
      dimensions: { width: 3, height: 3 },
    },
    {
      id: "5",
      orderNumber: "ORD-005",
      customerName: "Michael Wilson",
      date: "2023-06-11",
      total: 150.75,
      status: "pending",
      paymentStatus: "unpaid",
      items: 4,
      dimensions: { width: 8, height: 12 },
    },
  ]);

  // Filter orders based on search query and selected status
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === "all" || order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailsOpen(true);
  };

  const handleStatusChange = (orderId: string, newStatus: "pending" | "processing" | "completed" | "cancelled") => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const handleDownloadFiles = (orderId: string) => {
    // Simulate file download
    const link = document.createElement("a");
    link.href = "#";
    link.download = `order-${orderId}-files.zip`;
    link.click();
  };

  const generateInvoice = (orderId: string) => {
    // Simulate invoice generation
    const order = orders.find(o => o.id === orderId);
    if (order) {
      const link = document.createElement("a");
      link.href = "#";
      link.download = `invoice-${order.orderNumber}.pdf`;
      link.click();
    }
  };

  const calculatePrice = (order: Order) => {
    // Price calculation based on dimensions in cm
    const basePrice = 0.50; // €0.50 per cm²
    const area = (order.dimensions?.width || 5) * (order.dimensions?.height || 5);
    const calculatedPrice = area * basePrice * order.items;
    return calculatedPrice;
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getPaymentStatusBadgeColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "unpaid":
        return "bg-red-100 text-red-800";
      case "refunded":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const onDragStart = (e: React.DragEvent, orderId: string) => {
    e.dataTransfer.setData("text/plain", orderId);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (e: React.DragEvent, newStatus: "pending" | "processing" | "completed" | "cancelled") => {
    e.preventDefault();
    const orderId = e.dataTransfer.getData("text/plain");
    handleStatusChange(orderId, newStatus);
  };

  const KanbanColumn = ({ status, title, orders }: { status: string; title: string; orders: Order[] }) => (
    <div 
      className="flex-1 bg-gray-50 rounded-lg p-4"
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status as any)}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-700">{title}</h3>
        <Badge variant="secondary">{orders.length}</Badge>
      </div>
      <div className="space-y-3">
        {orders.map((order) => (
          <Card 
            key={order.id} 
            className="cursor-move hover:shadow-md transition-shadow"
            draggable
            onDragStart={(e) => onDragStart(e, order.id)}
          >
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-sm">{order.orderNumber}</h4>
                <Badge className={getPaymentStatusBadgeColor(order.paymentStatus)} variant="outline">
                  {order.paymentStatus}
                </Badge>
              </div>
              <p className="text-sm text-gray-600 mb-2">{order.customerName}</p>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{order.items} items</span>
                <span>€{order.total.toFixed(2)}</span>
              </div>
              {order.dimensions && (
                <div className="text-xs text-gray-500 mt-1">
                  {order.dimensions.width}×{order.dimensions.height} cm
                </div>
              )}
              <div className="flex justify-end mt-3 space-x-1">
                <Button variant="ghost" size="sm" onClick={() => handleViewOrder(order)}>
                  <Eye className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => generateInvoice(order.id)}>
                  <FileText className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const KanbanView = () => {
    const statusColumns = [
      { status: "pending", title: "Pending", orders: filteredOrders.filter(o => o.status === "pending") },
      { status: "processing", title: "Processing", orders: filteredOrders.filter(o => o.status === "processing") },
      { status: "completed", title: "Completed", orders: filteredOrders.filter(o => o.status === "completed") },
      { status: "cancelled", title: "Cancelled", orders: filteredOrders.filter(o => o.status === "cancelled") },
    ];

    return (
      <div className="flex gap-6 h-[600px] overflow-x-auto">
        {statusColumns.map((column) => (
          <KanbanColumn key={column.status} {...column} />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Order Management</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setViewMode(viewMode === "table" ? "kanban" : "table")}>
            {viewMode === "table" ? <Kanban className="mr-2 h-4 w-4" /> : <List className="mr-2 h-4 w-4" />}
            {viewMode === "table" ? "Kanban View" : "Table View"}
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Orders
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-6">
        <TabsList>
          <TabsTrigger value="all" onClick={() => setSelectedStatus("all")}>
            All Orders
          </TabsTrigger>
          <TabsTrigger
            value="pending"
            onClick={() => setSelectedStatus("pending")}
          >
            Pending
          </TabsTrigger>
          <TabsTrigger
            value="processing"
            onClick={() => setSelectedStatus("processing")}
          >
            Processing
          </TabsTrigger>
          <TabsTrigger
            value="completed"
            onClick={() => setSelectedStatus("completed")}
          >
            Completed
          </TabsTrigger>
          <TabsTrigger
            value="cancelled"
            onClick={() => setSelectedStatus("cancelled")}
          >
            Cancelled
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
          <Input
            placeholder="Search by order number or customer name"
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Select defaultValue="date-desc">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-desc">Date (Newest first)</SelectItem>
              <SelectItem value="date-asc">Date (Oldest first)</SelectItem>
              <SelectItem value="total-desc">Total (High to low)</SelectItem>
              <SelectItem value="total-asc">Total (Low to high)</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>

      {viewMode === "kanban" ? (
        <KanbanView />
      ) : (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">
                    Order # <ArrowUpDown className="ml-1 h-4 w-4 inline" />
                  </TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Dimensions (cm)</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">
                        {order.orderNumber}
                      </TableCell>
                      <TableCell>{order.customerName}</TableCell>
                      <TableCell>
                        {new Date(order.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>
                        {order.dimensions ? 
                          `${order.dimensions.width}×${order.dimensions.height}` : 
                          "N/A"
                        }
                      </TableCell>
                      <TableCell>€{order.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge
                          className={getStatusBadgeColor(order.status)}
                          variant="outline"
                        >
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={getPaymentStatusBadgeColor(
                            order.paymentStatus,
                          )}
                          variant="outline"
                        >
                          {order.paymentStatus.charAt(0).toUpperCase() +
                            order.paymentStatus.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleViewOrder(order)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleStatusChange(order.id, "processing")}>
                                <Edit className="mr-2 h-4 w-4" />
                                Mark as Processing
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusChange(order.id, "completed")}>
                                <Edit className="mr-2 h-4 w-4" />
                                Mark as Completed
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusChange(order.id, "cancelled")}>
                                <Edit className="mr-2 h-4 w-4" />
                                Cancel Order
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDownloadFiles(order.id)}>
                                <Download className="mr-2 h-4 w-4" />
                                Download Files
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => generateInvoice(order.id)}>
                                <FileText className="mr-2 h-4 w-4" />
                                Generate Invoice
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => alert(`Calculated price: €${calculatePrice(order).toFixed(2)}`)}>
                                <Calculator className="mr-2 h-4 w-4" />
                                Calculate Price
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={9}
                      className="text-center py-8 text-gray-500"
                    >
                      No orders found matching your criteria
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-3xl">
          {selectedOrder && <OrderDetails order={selectedOrder} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrderManagement;