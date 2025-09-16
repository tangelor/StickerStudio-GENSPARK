import React, { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Package,
  DollarSign,
  Tag,
  Settings,
  Download,
  FileText,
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";

interface Product {
  id: string;
  name: string;
  type: string;
  category: string;
  basePrice: number;
  material: string;
  sizes: string[];
  finishes: string[];
  minQuantity: number;
  maxQuantity: number;
  isActive: boolean;
  description: string;
  paperThickness?: string[];
  frontColors?: string[];
  backColors?: string[];
}

interface Category {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

const ProductConfiguration = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddCategoryDialogOpen, setIsAddCategoryDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  // Mock data for categories - add Posters category
  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "Stickers", description: "All types of stickers", isActive: true },
    { id: "2", name: "Labels", description: "Professional labels", isActive: true },
    { id: "3", name: "Premium", description: "Premium products", isActive: true },
    { id: "4", name: "Posters", description: "High-quality posters", isActive: true },
  ]);

  // Mock data for products with cm-based pricing - add poster products
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      name: "Die-Cut Stickers",
      type: "die-cut",
      category: "Stickers",
      basePrice: 0.50, // €0.50 per cm²
      material: "Vinyl",
      sizes: ["2×2 cm", "3×3 cm", "4×4 cm", "5×5 cm", "Custom"],
      finishes: ["Glossy", "Matte"],
      minQuantity: 10,
      maxQuantity: 10000,
      isActive: true,
      description: "Custom shaped stickers cut to your design - priced per cm²",
    },
    {
      id: "2",
      name: "Kiss-Cut Stickers",
      type: "kiss-cut",
      category: "Stickers",
      basePrice: 0.40, // €0.40 per cm²
      material: "Paper",
      sizes: ["2×2 cm", "3×3 cm", "4×4 cm", "Custom"],
      finishes: ["Glossy", "Matte", "Clear"],
      minQuantity: 25,
      maxQuantity: 5000,
      isActive: true,
      description: "Stickers on sheets, easy to peel - priced per cm²",
    },
    {
      id: "3",
      name: "Label Sheets",
      type: "labels",
      category: "Labels",
      basePrice: 0.30, // €0.30 per cm²
      material: "Paper",
      sizes: ["21×29.7 cm (A4)", "Custom"],
      finishes: ["Matte", "Glossy"],
      minQuantity: 50,
      maxQuantity: 2000,
      isActive: true,
      description: "Professional label sheets for various uses - priced per cm²",
    },
    {
      id: "4",
      name: "Holographic Stickers",
      type: "holographic",
      category: "Premium",
      basePrice: 0.90, // €0.90 per cm²
      material: "Holographic Vinyl",
      sizes: ["2×2 cm", "3×3 cm", "4×4 cm"],
      finishes: ["Rainbow", "Silver", "Gold"],
      minQuantity: 25,
      maxQuantity: 1000,
      isActive: false,
      description: "Eye-catching holographic effect stickers - priced per cm²",
    },
    {
      id: "5",
      name: "Standard Posters",
      type: "poster",
      category: "Posters",
      basePrice: 0.15, // €0.15 per cm²
      material: "Paper",
      sizes: ["29.7×42 cm (A3)", "42×59.4 cm (A2)", "59.4×84.1 cm (A1)", "84.1×118.9 cm (A0)", "Custom"],
      finishes: ["Matte", "Glossy", "Satin"],
      paperThickness: ["150gsm", "200gsm", "250gsm", "300gsm"],
      frontColors: ["Full Color", "Black & White", "Spot Color"],
      backColors: ["White", "Full Color", "Black & White"],
      minQuantity: 1,
      maxQuantity: 1000,
      isActive: true,
      description: "High-quality posters for advertising and decoration - priced per cm²",
    },
    {
      id: "6",
      name: "Premium Posters",
      type: "poster-premium",
      category: "Posters",
      basePrice: 0.25, // €0.25 per cm²
      material: "Premium Paper",
      sizes: ["29.7×42 cm (A3)", "42×59.4 cm (A2)", "59.4×84.1 cm (A1)", "84.1×118.9 cm (A0)", "Custom"],
      finishes: ["Matte", "Glossy", "Satin", "Canvas"],
      paperThickness: ["200gsm", "250gsm", "300gsm", "350gsm"],
      frontColors: ["Full Color", "Spot Color"],
      backColors: ["White", "Full Color"],
      minQuantity: 1,
      maxQuantity: 500,
      isActive: true,
      description: "Premium quality posters with enhanced paper and finishes - priced per cm²",
    },
  ]);

  const categoryNames = ["all", ...categories.filter(c => c.isActive).map(c => c.name)];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = (productData: Partial<Product>) => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: productData.name || "",
      type: productData.type || "",
      category: productData.category || "",
      basePrice: productData.basePrice || 0,
      material: productData.material || "",
      sizes: productData.sizes || [],
      finishes: productData.finishes || [],
      minQuantity: productData.minQuantity || 1,
      maxQuantity: productData.maxQuantity || 1000,
      isActive: productData.isActive ?? true,
      description: productData.description || "",
      paperThickness: [],
      frontColors: [],
      backColors: [],
    };
    setProducts([...products, newProduct]);
    setIsAddDialogOpen(false);
  };

  const handleEditProduct = (productData: Product) => {
    setProducts(
      products.map((p) => (p.id === productData.id ? productData : p))
    );
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const toggleProductStatus = (id: string) => {
    setProducts(
      products.map((p) =>
        p.id === id ? { ...p, isActive: !p.isActive } : p
      )
    );
  };

  const handleAddCategory = (categoryData: Partial<Category>) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name: categoryData.name || "",
      description: categoryData.description || "",
      isActive: categoryData.isActive ?? true,
    };
    setCategories([...categories, newCategory]);
    setIsAddCategoryDialogOpen(false);
  };

  const handleEditCategory = (categoryData: Category) => {
    setCategories(
      categories.map((c) => (c.id === categoryData.id ? categoryData : c))
    );
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string) => {
    // Check if any products use this category
    const productsUsingCategory = products.filter(p => p.category === categories.find(c => c.id === id)?.name);
    if (productsUsingCategory.length > 0) {
      alert(`Cannot delete category. ${productsUsingCategory.length} products are using this category.`);
      return;
    }
    setCategories(categories.filter((c) => c.id !== id));
  };

  const toggleCategoryStatus = (id: string) => {
    setCategories(
      categories.map((c) =>
        c.id === id ? { ...c, isActive: !c.isActive } : c
      )
    );
  };

  const ProductForm = ({
    product,
    onSave,
    onCancel,
  }: {
    product?: Product;
    onSave: (product: Product) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<Product>(
      product || {
        id: "",
        name: "",
        type: "",
        category: "",
        basePrice: 0,
        material: "",
        sizes: [],
        finishes: [],
        minQuantity: 1,
        maxQuantity: 1000,
        isActive: true,
        description: "",
        paperThickness: [],
        frontColors: [],
        backColors: [],
      }
    );

    const isPosterType = formData.type === "poster" || formData.type === "poster-premium";

    return (
      <div className="space-y-4 max-h-[70vh] overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="productName">Product Name</Label>
            <Input
              id="productName"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter product name"
            />
          </div>

          <div>
            <Label htmlFor="productType">Product Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value) =>
                setFormData({ ...formData, type: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="die-cut">Die-Cut Stickers</SelectItem>
                <SelectItem value="kiss-cut">Kiss-Cut Stickers</SelectItem>
                <SelectItem value="labels">Labels</SelectItem>
                <SelectItem value="holographic">Holographic</SelectItem>
                <SelectItem value="poster">Standard Poster</SelectItem>
                <SelectItem value="poster-premium">Premium Poster</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({ ...formData, category: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.filter(c => c.isActive).map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="basePrice">Base Price (€ per cm²)</Label>
            <Input
              id="basePrice"
              type="number"
              step="0.01"
              value={formData.basePrice}
              onChange={(e) =>
                setFormData({ ...formData, basePrice: parseFloat(e.target.value) || 0 })
              }
              placeholder="0.00"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="material">Material</Label>
          <Input
            id="material"
            value={formData.material}
            onChange={(e) =>
              setFormData({ ...formData, material: e.target.value })
            }
            placeholder="Enter material type"
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Product description"
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="minQuantity">Minimum Quantity</Label>
            <Input
              id="minQuantity"
              type="number"
              value={formData.minQuantity}
              onChange={(e) =>
                setFormData({ ...formData, minQuantity: parseInt(e.target.value) || 1 })
              }
            />
          </div>

          <div>
            <Label htmlFor="maxQuantity">Maximum Quantity</Label>
            <Input
              id="maxQuantity"
              type="number"
              value={formData.maxQuantity}
              onChange={(e) =>
                setFormData({ ...formData, maxQuantity: parseInt(e.target.value) || 1000 })
              }
            />
          </div>
        </div>

        {/* Poster-specific fields */}
        {isPosterType && (
          <>
            <div>
              <Label>Paper Thickness Options</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {["150gsm", "200gsm", "250gsm", "300gsm", "350gsm"].map((thickness) => (
                  <div key={thickness} className="flex items-center space-x-2">
                    <Checkbox
                      id={`thickness-${thickness}`}
                      checked={formData.paperThickness?.includes(thickness)}
                      onCheckedChange={(checked) => {
                        const current = formData.paperThickness || [];
                        if (checked) {
                          setFormData({
                            ...formData,
                            paperThickness: [...current, thickness],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            paperThickness: current.filter((t) => t !== thickness),
                          });
                        }
                      }}
                    />
                    <Label htmlFor={`thickness-${thickness}`} className="text-sm">
                      {thickness}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Front Color Options</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {["Full Color", "Black & White", "Spot Color"].map((color) => (
                  <div key={color} className="flex items-center space-x-2">
                    <Checkbox
                      id={`front-${color}`}
                      checked={formData.frontColors?.includes(color)}
                      onCheckedChange={(checked) => {
                        const current = formData.frontColors || [];
                        if (checked) {
                          setFormData({
                            ...formData,
                            frontColors: [...current, color],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            frontColors: current.filter((c) => c !== color),
                          });
                        }
                      }}
                    />
                    <Label htmlFor={`front-${color}`} className="text-sm">
                      {color}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label>Back Color Options</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {["White", "Full Color", "Black & White"].map((color) => (
                  <div key={color} className="flex items-center space-x-2">
                    <Checkbox
                      id={`back-${color}`}
                      checked={formData.backColors?.includes(color)}
                      onCheckedChange={(checked) => {
                        const current = formData.backColors || [];
                        if (checked) {
                          setFormData({
                            ...formData,
                            backColors: [...current, color],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            backColors: current.filter((c) => c !== color),
                          });
                        }
                      }}
                    />
                    <Label htmlFor={`back-${color}`} className="text-sm">
                      {color}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div>
          <Label>Available Sizes</Label>
          <div className="flex flex-wrap gap-2 mt-2">
            {isPosterType ? 
              ["29.7×42 cm (A3)", "42×59.4 cm (A2)", "59.4×84.1 cm (A1)", "84.1×118.9 cm (A0)", "Custom"].map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={formData.sizes.includes(size)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({
                          ...formData,
                          sizes: [...formData.sizes, size],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          sizes: formData.sizes.filter((s) => s !== size),
                        });
                      }
                    }}
                  />
                  <Label htmlFor={`size-${size}`} className="text-sm">
                    {size}
                  </Label>
                </div>
              )) :
              ["2×2 cm", "3×3 cm", "4×4 cm", "5×5 cm", "Custom"].map((size) => (
                <div key={size} className="flex items-center space-x-2">
                  <Checkbox
                    id={`size-${size}`}
                    checked={formData.sizes.includes(size)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({
                          ...formData,
                          sizes: [...formData.sizes, size],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          sizes: formData.sizes.filter((s) => s !== size),
                        });
                      }
                    }}
                  />
                  <Label htmlFor={`size-${size}`} className="text-sm">
                    {size}
                  </Label>
                </div>
              ))
            }
          </div>
        </div>

        <div>
          <Label>Available Finishes</Label>
          <div className="flex flex-wrap gap-2 mt-2">
            {isPosterType ?
              ["Matte", "Glossy", "Satin", "Canvas"].map((finish) => (
                <div key={finish} className="flex items-center space-x-2">
                  <Checkbox
                    id={`finish-${finish}`}
                    checked={formData.finishes.includes(finish)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({
                          ...formData,
                          finishes: [...formData.finishes, finish],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          finishes: formData.finishes.filter((f) => f !== finish),
                        });
                      }
                    }}
                  />
                  <Label htmlFor={`finish-${finish}`} className="text-sm">
                    {finish}
                  </Label>
                </div>
              )) :
              ["Glossy", "Matte", "Clear", "Rainbow", "Silver", "Gold"].map((finish) => (
                <div key={finish} className="flex items-center space-x-2">
                  <Checkbox
                    id={`finish-${finish}`}
                    checked={formData.finishes.includes(finish)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData({
                          ...formData,
                          finishes: [...formData.finishes, finish],
                        });
                      } else {
                        setFormData({
                          ...formData,
                          finishes: formData.finishes.filter((f) => f !== finish),
                        });
                      }
                    }}
                  />
                  <Label htmlFor={`finish-${finish}`} className="text-sm">
                    {finish}
                  </Label>
                </div>
              ))
            }
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="productActive"
            checked={formData.isActive}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, isActive: checked })
            }
          />
          <Label htmlFor="productActive">Active Product</Label>
        </div>

        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={() => onSave(formData)}>
            {product ? "Update" : "Create"} Product
          </Button>
        </div>
      </div>
    );
  };

  const CategoryForm = ({
    category,
    onSave,
    onCancel,
  }: {
    category?: Category;
    onSave: (category: Category) => void;
    onCancel: () => void;
  }) => {
    const [formData, setFormData] = useState<Category>(
      category || {
        id: "",
        name: "",
        description: "",
        isActive: true,
      }
    );

    return (
      <div className="space-y-4">
        <div>
          <Label htmlFor="categoryName">Category Name</Label>
          <Input
            id="categoryName"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Enter category name"
          />
        </div>

        <div>
          <Label htmlFor="categoryDescription">Description</Label>
          <Textarea
            id="categoryDescription"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            placeholder="Category description"
            rows={3}
          />
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="categoryActive"
            checked={formData.isActive}
            onCheckedChange={(checked) =>
              setFormData({ ...formData, isActive: checked })
            }
          />
          <Label htmlFor="categoryActive">Active Category</Label>
        </div>

        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={() => onSave(formData)}>
            {category ? "Update" : "Create"} Category
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Product Configuration</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <ProductForm
              onSave={handleAddProduct}
              onCancel={() => setIsAddDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="products" className="mb-6">
        <TabsList>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="pricing">Pricing Rules</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <Input
                placeholder="Search products..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.filter(c => c.isActive).map((category) => (
                    <SelectItem key={category.id} value={category.name}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Products</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Base Price</TableHead>
                    <TableHead>Material</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">
                        {product.name}
                      </TableCell>
                      <TableCell>{product.type}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{product.category}</Badge>
                      </TableCell>
                      <TableCell>${product.basePrice.toFixed(2)}</TableCell>
                      <TableCell>{product.material}</TableCell>
                      <TableCell>
                        <Badge
                          variant={product.isActive ? "default" : "secondary"}
                        >
                          {product.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingProduct(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleProductStatus(product.id)}
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Manage Categories</h2>
            <Dialog open={isAddCategoryDialogOpen} onOpenChange={setIsAddCategoryDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Category</DialogTitle>
                </DialogHeader>
                <CategoryForm
                  onSave={handleAddCategory}
                  onCancel={() => setIsAddCategoryDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Product Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Products</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">
                        {category.name}
                      </TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>
                        {products.filter((p) => p.category === category.name).length}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={category.isActive ? "default" : "secondary"}
                        >
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingCategory(category)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleCategoryStatus(category.id)}
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteCategory(category.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pricing">
          <Card>
            <CardHeader>
              <CardTitle>Pricing Rules (Centimeter-based)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Base Pricing per cm²</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Standard Stickers:</span>
                      <span className="ml-2 font-medium">€0.40-0.50 per cm²</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Premium Stickers:</span>
                      <span className="ml-2 font-medium">€0.80-0.90 per cm²</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Labels:</span>
                      <span className="ml-2 font-medium">€0.30 per cm²</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Custom Shapes:</span>
                      <span className="ml-2 font-medium">+20% surcharge</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Quantity Discounts</h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">100+ items:</span>
                      <span className="ml-2 font-medium">10% discount</span>
                    </div>
                    <div>
                      <span className="text-gray-500">500+ items:</span>
                      <span className="ml-2 font-medium">15% discount</span>
                    </div>
                    <div>
                      <span className="text-gray-500">1000+ items:</span>
                      <span className="ml-2 font-medium">20% discount</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h3 className="font-medium mb-2">Standard Sizes (cm)</h3>
                  <div className="grid grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Small:</span>
                      <span className="ml-2 font-medium">2×2 cm (4 cm²)</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Medium:</span>
                      <span className="ml-2 font-medium">5×5 cm (25 cm²)</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Large:</span>
                      <span className="ml-2 font-medium">10×10 cm (100 cm²)</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Custom:</span>
                      <span className="ml-2 font-medium">Any size</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Category Dialog */}
      <Dialog
        open={editingCategory !== null}
        onOpenChange={() => setEditingCategory(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
          </DialogHeader>
          {editingCategory && (
            <CategoryForm
              category={editingCategory}
              onSave={handleEditCategory}
              onCancel={() => setEditingCategory(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog */}
      <Dialog
        open={editingProduct !== null}
        onOpenChange={() => setEditingProduct(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editingProduct && (
            <ProductForm
              product={editingProduct}
              onSave={handleEditProduct}
              onCancel={() => setEditingProduct(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductConfiguration;