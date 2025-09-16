import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  FileText,
  CreditCard,
  Package,
  Truck,
  CheckCircle,
  AlertCircle,
  Clock,
  User,
} from "lucide-react";

interface OrderDetailsProps {
  order?: OrderData;
  isOpen?: boolean;
  onClose?: () => void;
}

interface OrderData {
  id: string;
  orderNumber: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  customer: {
    name: string;
    email: string;
    avatar?: string;
  };
  shipping: {
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  payment: {
    method: string;
    status: "paid" | "pending" | "failed";
    total: number;
    invoiceNumber?: string;
    vatRate?: number;
    subtotal?: number;
    vatAmount?: number;
  };
  items: {
    name: string;
    type: string;
    quantity: number;
    price: number;
    dimensions?: {
      width: number; // in cm
      height: number; // in cm
    };
    specifications: {
      shape?: string;
      size?: string;
      material?: string;
      finish?: string;
    };
    fileUrl?: string;
  }[];
  notes?: string;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({
  order = {
    id: "ord_123456",
    orderNumber: "SS-2023-1234",
    date: "2023-06-15T10:30:00Z",
    status: "processing",
    customer: {
      name: "Jane Smith",
      email: "jane.smith@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
    },
    shipping: {
      address: "123 Main Street, Apt 4B",
      city: "Berlin",
      postalCode: "10115",
      country: "Germany",
    },
    payment: {
      method: "Credit Card",
      status: "paid",
      total: 89.95,
      invoiceNumber: "INV-2023-1234",
      vatRate: 19,
      subtotal: 75.59,
      vatAmount: 14.36,
    },
    items: [
      {
        name: "Custom Die-Cut Stickers",
        type: "die-cut",
        quantity: 50,
        price: 49.95,
        dimensions: { width: 5, height: 5 },
        specifications: {
          shape: "Custom",
          size: "5×5 cm",
          material: "Vinyl",
          finish: "Glossy",
        },
        fileUrl: "https://example.com/files/sticker1.pdf",
      },
      {
        name: "Round Kiss-Cut Stickers",
        type: "kiss-cut",
        quantity: 100,
        price: 40.0,
        dimensions: { width: 3, height: 3 },
        specifications: {
          shape: "Circle",
          size: "3×3 cm",
          material: "Matte Paper",
          finish: "Matte",
        },
        fileUrl: "https://example.com/files/sticker2.pdf",
      },
    ],
    notes: "Customer requested rush processing if possible.",
  },
  isOpen = true,
  onClose = () => {},
}) => {
  const [currentStatus, setCurrentStatus] = useState(order.status);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<string>(order.status);

  // Ensure items is always an array
  const orderItems = Array.isArray(order.items) ? order.items : [];
  
  // Ensure payment object exists with defaults
  const payment = order.payment || {
    method: "Unknown",
    status: "pending",
    total: 0,
    invoiceNumber: "N/A",
  };

  // Ensure shipping object exists with defaults
  const shipping = order.shipping || {
    address: "No address provided",
    city: "Unknown",
    postalCode: "N/A",
    country: "Unknown",
  };

  // Ensure customer object exists with defaults
  const customer = order.customer || {
    name: "Unknown Customer",
    email: "no-email@example.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "processing":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "processing":
        return <Package className="h-4 w-4" />;
      case "shipped":
        return <Truck className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      case "cancelled":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleStatusChange = (value: string) => {
    setNewStatus(value);
    setConfirmDialogOpen(true);
  };

  const confirmStatusChange = () => {
    setCurrentStatus(newStatus as any);
    setConfirmDialogOpen(false);
    // Here you would typically make an API call to update the order status
  };

  const downloadFile = (fileUrl: string, fileName: string) => {
    // In a real implementation, this would handle the file download
    console.log(`Downloading ${fileName} from ${fileUrl}`);
  };

  const downloadInvoice = () => {
    // Simulate invoice download
    const link = document.createElement("a");
    link.href = "#";
    link.download = `invoice-${payment.invoiceNumber || 'unknown'}.pdf`;
    link.click();
  };

  const calculateItemPrice = (item: any) => {
    if (item.dimensions) {
      const area = item.dimensions.width * item.dimensions.height; // cm²
      const basePrice = 0.50; // €0.50 per cm²
      return area * basePrice * item.quantity;
    }
    return item.price;
  };

  const calculateSubtotal = () => {
    return orderItems.reduce((sum, item) => sum + calculateItemPrice(item), 0);
  };

  const calculateVAT = (subtotal: number, vatRate: number = 19) => {
    return subtotal * (vatRate / 100);
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const vat = calculateVAT(subtotal, payment.vatRate || 19);
    return subtotal + vat;
  };

  const generateDetailedInvoice = () => {
    const subtotal = calculateSubtotal();
    const vatAmount = calculateVAT(subtotal, payment.vatRate || 19);
    const total = subtotal + vatAmount;
    
    const invoiceData = {
      orderNumber: order.orderNumber,
      invoiceNumber: payment.invoiceNumber || `INV-${order.orderNumber}`,
      date: new Date().toISOString(),
      customer: customer,
      shipping: shipping,
      items: orderItems.map(item => ({
        ...item,
        calculatedPrice: calculateItemPrice(item),
        area: item.dimensions ? item.dimensions.width * item.dimensions.height : 0,
      })),
      subtotal,
      vatRate: payment.vatRate || 19,
      vatAmount,
      total,
    };
    
    // In a real app, this would generate a PDF invoice
    console.log('Invoice Data:', invoiceData);
    
    // Simulate download
    const link = document.createElement("a");
    link.href = "#";
    link.download = `invoice-${invoiceData.invoiceNumber}.pdf`;
    link.click();
  };

  if (!isOpen) return null;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden max-w-4xl w-full">
      <div className="p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Order #{order.orderNumber}
            </h2>
            <p className="text-sm text-gray-500">{formatDate(order.date)}</p>
          </div>
          <div className="flex space-x-2">
            <Badge
              className={`flex items-center gap-1 px-3 py-1 ${getStatusColor(currentStatus)}`}
            >
              {getStatusIcon(currentStatus)}
              <span className="capitalize">{currentStatus}</span>
            </Badge>
            <Button variant="outline" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>

        <Tabs defaultValue="details">
          <TabsList className="mb-4">
            <TabsTrigger value="details">Order Details</TabsTrigger>
            <TabsTrigger value="customer">Customer</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
            <TabsTrigger value="invoice">Invoice</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderItems.map((item, index) => (
                    <div key={index} className="border rounded-md p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-500">
                            Quantity: {item.quantity}
                          </p>
                          {item.dimensions && (
                            <p className="text-sm text-gray-500">
                              Dimensions: {item.dimensions.width}×{item.dimensions.height} cm 
                              ({item.dimensions.width * item.dimensions.height} cm²)
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            €{calculateItemPrice(item).toFixed(2)}
                          </p>
                          {item.dimensions && (
                            <p className="text-xs text-gray-500">
                              €{(calculateItemPrice(item) / (item.dimensions.width * item.dimensions.height * item.quantity)).toFixed(2)}/cm²
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                        {Object.entries(item.specifications || {}).map(
                          ([key, value]) => (
                            <div key={key}>
                              <span className="text-gray-500 capitalize">
                                {key}:{" "}
                              </span>
                              <span>{value}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t pt-4">
                <div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Subtotal:</span>
                      <span className="text-sm">€{calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">VAT ({payment.vatRate || 19}%):</span>
                      <span className="text-sm">€{calculateVAT(calculateSubtotal(), payment.vatRate).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Total:</span>
                      <span>€{calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Badge
                    className={`mr-2 ${getPaymentStatusColor(payment.status)}`}
                  >
                    {payment.status}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={generateDetailedInvoice}
                  >
                    <FileText className="h-4 w-4" />
                    Generate Invoice
                  </Button>
                </div>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p>{shipping.address}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">City</p>
                      <p>{shipping.city}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Postal Code</p>
                      <p>{shipping.postalCode}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Country</p>
                    <p>{shipping.country}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {order.notes && (
              <Card>
                <CardHeader>
                  <CardTitle>Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{order.notes}</p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Update Status</CardTitle>
                <CardDescription>
                  Change the current order status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Select
                  onValueChange={handleStatusChange}
                  defaultValue={currentStatus}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="customer">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={customer.avatar} alt={customer.name} />
                    <AvatarFallback>
                      {customer.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm text-gray-500">Name</p>
                      <p className="font-medium">{customer.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p>{customer.email}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <User className="mr-2 h-4 w-4" />
                  View Customer Profile
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="files">
            <Card>
              <CardHeader>
                <CardTitle>Order Files</CardTitle>
                <CardDescription>
                  Download artwork files for production
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orderItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-3 border rounded-md"
                    >
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.specifications?.size || 'N/A'}
                        </p>
                      </div>
                      {item.fileUrl ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex items-center gap-2"
                          onClick={() =>
                            downloadFile(
                              item.fileUrl!,
                              `${order.orderNumber}-item-${index + 1}.pdf`,
                            )
                          }
                        >
                          <Download className="h-4 w-4" />
                          Download
                        </Button>
                      ) : (
                        <Badge variant="outline">No file</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download All Files
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="invoice">
            <Card>
              <CardHeader>
                <CardTitle>Invoice Details</CardTitle>
                <CardDescription>
                  Detailed invoice information and calculations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Invoice Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Invoice Number:</span>
                          <span>{payment.invoiceNumber || `INV-${order.orderNumber}`}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Order Number:</span>
                          <span>{order.orderNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Date:</span>
                          <span>{formatDate(order.date)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Payment Method:</span>
                          <span>{payment.method}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Billing Address</h4>
                      <div className="text-sm text-gray-600">
                        <p>{customer.name}</p>
                        <p>{shipping.address}</p>
                        <p>{shipping.city}, {shipping.postalCode}</p>
                        <p>{shipping.country}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Item Breakdown</h4>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Item</TableHead>
                          <TableHead>Dimensions</TableHead>
                          <TableHead>Qty</TableHead>
                          <TableHead>Rate/cm²</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orderItems.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>
                              {item.dimensions ? 
                                `${item.dimensions.width}×${item.dimensions.height} cm (${item.dimensions.width * item.dimensions.height} cm²)` : 
                                'N/A'
                              }
                            </TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>
                              {item.dimensions ? 
                                `€${(calculateItemPrice(item) / (item.dimensions.width * item.dimensions.height * item.quantity)).toFixed(2)}` : 
                                'Fixed'
                              }
                            </TableCell>
                            <TableCell className="text-right">
                              €{calculateItemPrice(item).toFixed(2)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-end">
                      <div className="w-64 space-y-2">
                        <div className="flex justify-between">
                          <span>Subtotal:</span>
                          <span>€{calculateSubtotal().toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>VAT ({payment.vatRate || 19}%):</span>
                          <span>€{calculateVAT(calculateSubtotal(), payment.vatRate).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg border-t pt-2">
                          <span>Total:</span>
                          <span>€{calculateTotal().toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={generateDetailedInvoice} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Invoice PDF
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Status Change</DialogTitle>
            <DialogDescription>
              Are you sure you want to change the order status from{" "}
              <span className="font-medium">{currentStatus}</span> to{" "}
              <span className="font-medium">{newStatus}</span>?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setConfirmDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={confirmStatusChange}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OrderDetails;