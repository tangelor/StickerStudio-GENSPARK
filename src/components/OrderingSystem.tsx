import React, { useState } from "react";
import {
  Upload,
  Calculator,
  ShoppingCart,
  ArrowRight,
  ArrowLeft,
  Check,
  Info,
  Package,
  Palette,
  Ruler,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

type OrderStep = "product" | "customize" | "upload" | "review" | "checkout";

interface OrderConfig {
  productType: string;
  material: string;
  size: string;
  customSize?: { width: number; height: number };
  finish: string;
  quantity: number;
  shape: string;
  uploadedFile?: File;
  specialInstructions: string;
}

const OrderingSystem = () => {
  const [currentStep, setCurrentStep] = useState<OrderStep>("product");
  const [orderConfig, setOrderConfig] = useState<OrderConfig>({
    productType: "",
    material: "",
    size: "",
    finish: "",
    quantity: 50,
    shape: "",
    specialInstructions: "",
  });

  const steps = [
    { id: "product", name: "Product", icon: Package },
    { id: "customize", name: "Customize", icon: Palette },
    { id: "upload", name: "Upload", icon: Upload },
    { id: "review", name: "Review", icon: FileText },
    { id: "checkout", name: "Checkout", icon: ShoppingCart },
  ];

  const products = [
    {
      id: "die-cut",
      name: "Die-Cut Stickers",
      description: "Custom shaped stickers cut precisely to your design",
      basePrice: 0.25,
      image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&q=80",
      popular: true,
    },
    {
      id: "kiss-cut",
      name: "Kiss-Cut Stickers",
      description: "Stickers on sheets, perfect for easy peeling",
      basePrice: 0.20,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&q=80",
      popular: false,
    },
    {
      id: "labels",
      name: "Label Sheets",
      description: "Professional labels for products and packaging",
      basePrice: 0.15,
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&q=80",
      popular: false,
    },
    {
      id: "holographic",
      name: "Holographic Stickers",
      description: "Eye-catching holographic effect stickers",
      basePrice: 0.45,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&q=80",
      popular: false,
    },
  ];

  const materials = {
    "die-cut": ["Vinyl", "Paper", "Clear Vinyl"],
    "kiss-cut": ["Paper", "Vinyl"],
    "labels": ["Paper", "Vinyl", "Waterproof"],
    "holographic": ["Holographic Vinyl"],
  };

  const sizes = ["2x2", "3x3", "4x4", "5x5", "Custom"];
  const finishes = ["Glossy", "Matte", "Clear"];
  const shapes = ["Square", "Circle", "Rectangle", "Custom"];

  const calculatePrice = () => {
    const product = products.find(p => p.id === orderConfig.productType);
    if (!product) return 0;

    let price = product.basePrice * orderConfig.quantity;
    
    // Size multipliers
    const sizeMultipliers: { [key: string]: number } = {
      "2x2": 1.0,
      "3x3": 1.5,
      "4x4": 2.0,
      "5x5": 2.5,
      "Custom": 2.0,
    };
    
    price *= sizeMultipliers[orderConfig.size] || 1.0;
    
    // Material multipliers
    if (orderConfig.material === "Vinyl") price *= 1.2;
    if (orderConfig.material === "Holographic Vinyl") price *= 2.0;
    
    // Quantity discounts
    if (orderConfig.quantity >= 1000) price *= 0.8;
    else if (orderConfig.quantity >= 500) price *= 0.85;
    else if (orderConfig.quantity >= 100) price *= 0.9;
    
    return Math.max(price, 10); // Minimum order value
  };

  const getStepProgress = () => {
    const stepIndex = steps.findIndex(step => step.id === currentStep);
    return ((stepIndex + 1) / steps.length) * 100;
  };

  const nextStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id as OrderStep);
    }
  };

  const prevStep = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id as OrderStep);
    }
  };

  const ProductSelection = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Choose Your Product</h2>
        <p className="text-gray-600 mb-6">Select the type of stickers you want to create</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product) => (
          <Card 
            key={product.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              orderConfig.productType === product.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setOrderConfig({...orderConfig, productType: product.id})}
          >
            {product.popular && (
              <div className="bg-blue-600 text-white text-center py-2 text-sm font-medium rounded-t-lg">
                Most Popular
              </div>
            )}
            <div className="aspect-video overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-600">
                  From €{product.basePrice.toFixed(2)}
                </span>
                {orderConfig.productType === product.id && (
                  <Badge className="bg-blue-100 text-blue-800">Selected</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const CustomizeProduct = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Customize Your Order</h2>
        <p className="text-gray-600 mb-6">Configure the specifications for your stickers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <Label htmlFor="material">Material</Label>
            <Select
              value={orderConfig.material}
              onValueChange={(value) => setOrderConfig({...orderConfig, material: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select material" />
              </SelectTrigger>
              <SelectContent>
                {materials[orderConfig.productType as keyof typeof materials]?.map((material) => (
                  <SelectItem key={material} value={material}>{material}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="size">Size</Label>
            <Select
              value={orderConfig.size}
              onValueChange={(value) => setOrderConfig({...orderConfig, size: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {sizes.map((size) => (
                  <SelectItem key={size} value={size}>
                    {size === "Custom" ? "Custom Size" : `${size} inches`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {orderConfig.size === "Custom" && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="width">Width (inches)</Label>
                <Input
                  id="width"
                  type="number"
                  step="0.1"
                  placeholder="Width"
                  onChange={(e) => setOrderConfig({
                    ...orderConfig,
                    customSize: {
                      ...orderConfig.customSize,
                      width: parseFloat(e.target.value) || 0
                    } as any
                  })}
                />
              </div>
              <div>
                <Label htmlFor="height">Height (inches)</Label>
                <Input
                  id="height"
                  type="number"
                  step="0.1"
                  placeholder="Height"
                  onChange={(e) => setOrderConfig({
                    ...orderConfig,
                    customSize: {
                      ...orderConfig.customSize,
                      height: parseFloat(e.target.value) || 0
                    } as any
                  })}
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="finish">Finish</Label>
            <Select
              value={orderConfig.finish}
              onValueChange={(value) => setOrderConfig({...orderConfig, finish: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select finish" />
              </SelectTrigger>
              <SelectContent>
                {finishes.map((finish) => (
                  <SelectItem key={finish} value={finish}>{finish}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="shape">Shape</Label>
            <Select
              value={orderConfig.shape}
              onValueChange={(value) => setOrderConfig({...orderConfig, shape: value})}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select shape" />
              </SelectTrigger>
              <SelectContent>
                {shapes.map((shape) => (
                  <SelectItem key={shape} value={shape}>{shape}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              min="10"
              max="10000"
              value={orderConfig.quantity}
              onChange={(e) => setOrderConfig({...orderConfig, quantity: parseInt(e.target.value) || 50})}
            />
            <p className="text-sm text-gray-500 mt-1">Minimum order: 10 pieces</p>
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Price Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Base price per unit:</span>
                  <span>€{products.find(p => p.id === orderConfig.productType)?.basePrice.toFixed(2) || '0.00'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span>{orderConfig.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Size:</span>
                  <span>{orderConfig.size || 'Not selected'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Material:</span>
                  <span>{orderConfig.material || 'Not selected'}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>€{calculatePrice().toFixed(2)}</span>
                </div>
              </div>
              
              {orderConfig.quantity >= 100 && (
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-green-700">
                    <Check className="h-4 w-4" />
                    <span className="text-sm font-medium">Volume discount applied!</span>
                  </div>
                </div>
              )}
              
              {calculatePrice() >= 50 && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-blue-700">
                    <Check className="h-4 w-4" />
                    <span className="text-sm font-medium">Free shipping included!</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const FileUpload = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Upload Your Design</h2>
        <p className="text-gray-600 mb-6">Upload your artwork files for printing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors">
            <CardContent className="p-8 text-center">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Drop your files here</h3>
              <p className="text-gray-500 mb-4">or click to browse</p>
              <Button variant="outline">
                Choose Files
              </Button>
              <p className="text-xs text-gray-400 mt-4">
                Supported formats: PDF, AI, EPS, PNG, JPG (max 50MB)
              </p>
            </CardContent>
          </Card>

          <div>
            <Label htmlFor="instructions">Special Instructions</Label>
            <Textarea
              id="instructions"
              placeholder="Any special requirements or notes for your order..."
              value={orderConfig.specialInstructions}
              onChange={(e) => setOrderConfig({...orderConfig, specialInstructions: e.target.value})}
              rows={4}
            />
          </div>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Design Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Resolution</p>
                    <p className="text-sm text-gray-600">300 DPI minimum for best quality</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Vector Files Preferred</p>
                    <p className="text-sm text-gray-600">AI, EPS, or PDF with vector graphics</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Color Mode</p>
                    <p className="text-sm text-gray-600">CMYK for print, RGB for digital preview</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Bleed Area</p>
                    <p className="text-sm text-gray-600">0.125" bleed for die-cut stickers</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const OrderReview = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Review Your Order</h2>
        <p className="text-gray-600 mb-6">Please review all details before proceeding to checkout</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Product:</span>
                <span className="font-medium">
                  {products.find(p => p.id === orderConfig.productType)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Material:</span>
                <span className="font-medium">{orderConfig.material}</span>
              </div>
              <div className="flex justify-between">
                <span>Size:</span>
                <span className="font-medium">{orderConfig.size}</span>
              </div>
              <div className="flex justify-between">
                <span>Finish:</span>
                <span className="font-medium">{orderConfig.finish}</span>
              </div>
              <div className="flex justify-between">
                <span>Shape:</span>
                <span className="font-medium">{orderConfig.shape}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span className="font-medium">{orderConfig.quantity}</span>
              </div>
            </CardContent>
          </Card>

          {orderConfig.specialInstructions && (
            <Card>
              <CardHeader>
                <CardTitle>Special Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{orderConfig.specialInstructions}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>€{calculatePrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{calculatePrice() >= 50 ? 'Free' : '€4.99'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (19%):</span>
                  <span>€{(calculatePrice() * 0.19).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>€{(calculatePrice() * 1.19 + (calculatePrice() >= 50 ? 0 : 4.99)).toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Production Timeline</h4>
                <p className="text-sm text-blue-700">
                  Your order will be ready for shipping in 3-5 business days after artwork approval.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const Checkout = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        <p className="text-gray-600 mb-6">Complete your order with payment and shipping information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div>
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Main Street" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="Berlin" />
                </div>
                <div>
                  <Label htmlFor="postal">Postal Code</Label>
                  <Input id="postal" placeholder="10115" />
                </div>
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="de">Germany</SelectItem>
                    <SelectItem value="fr">France</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="es">Spain</SelectItem>
                    <SelectItem value="it">Italy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Button variant="outline" className="h-16 flex flex-col">
                  <span className="text-xs">Credit Card</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col">
                  <span className="text-xs">PayPal</span>
                </Button>
                <Button variant="outline" className="h-16 flex flex-col">
                  <span className="text-xs">Bank Transfer</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>€{calculatePrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{calculatePrice() >= 50 ? 'Free' : '€4.99'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (19%):</span>
                  <span>€{(calculatePrice() * 0.19).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>€{(calculatePrice() * 1.19 + (calculatePrice() >= 50 ? 0 : 4.99)).toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Complete Order
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-xs text-gray-500 text-center">
                By placing this order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case "product":
        return <ProductSelection />;
      case "customize":
        return <CustomizeProduct />;
      case "upload":
        return <FileUpload />;
      case "review":
        return <OrderReview />;
      case "checkout":
        return <Checkout />;
      default:
        return <ProductSelection />;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case "product":
        return orderConfig.productType !== "";
      case "customize":
        return orderConfig.material && orderConfig.size && orderConfig.finish && orderConfig.shape;
      case "upload":
        return true; // Can proceed without file for demo
      case "review":
        return true;
      case "checkout":
        return false; // Final step
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Package className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">StickerStudio</span>
            </div>
            <div className="text-sm text-gray-500">
              Need help? Call +49 (0) 123 456789
            </div>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = steps.findIndex(s => s.id === currentStep) > index;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                    ${isActive ? 'border-blue-500 bg-blue-500 text-white' : 
                      isCompleted ? 'border-green-500 bg-green-500 text-white' : 
                      'border-gray-300 text-gray-400'}
                  `}>
                    {isCompleted ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    {step.name}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
          <Progress value={getStepProgress()} className="h-2" />
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {renderCurrentStep()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === "product"}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          
          {currentStep !== "checkout" && (
            <Button
              onClick={nextStep}
              disabled={!canProceed()}
            >
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrderingSystem;