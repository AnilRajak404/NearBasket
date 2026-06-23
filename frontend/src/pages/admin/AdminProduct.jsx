import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import ImageUpload from "@/components/ImageUpload";
import axios from "axios";
import { toast } from "sonner";
import { setProducts } from "@/redux/productSlice";
import { PaginationSelect, PaginationFooter } from "@/components/Pagination";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Label } from "@/components/ui/label";

const AdminProduct = () => {
  const { products } = useSelector((state) => state.product);
  const navigate = useNavigate();
  const accessToken = localStorage.getItem("accessToken");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortOrder]);

  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  // FIXED ✅
  const [editProduct, setEditProduct] = useState(null);

  let filteredProducts = products.filter(
    (product) =>
      product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );



  if (sortOrder === "lowToHigh") {
    filteredProducts = [...filteredProducts].sort ((a, b) => a.productPrice - b.productPrice);
  } 
  if (sortOrder === "highToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.productPrice - a.productPrice);
  } 

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );


  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("productName", editProduct.productName);
      formData.append("productPrice", editProduct.productPrice);
      formData.append("productDesc", editProduct.productDesc);
      formData.append("category", editProduct.category);
      formData.append("brand", editProduct.brand);

      // Existing images

      const existingImages = editProduct.productImg
        .filter((img) => !(img instanceof File) && img.public_id)
        .map((img) => img.public_id);

      formData.append("existingImages", JSON.stringify(existingImages));

      // New Files

      editProduct.productImg
        .filter((img) => img instanceof File)
        .forEach((file) => {
          formData.append("files", file);
        });

      const res = await axios.put(
        `http://localhost:8000/api/v1/product/update/${editProduct._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        toast.success("Product updated successfully");

        const updatedProducts = products.map((p) =>
          p._id === editProduct._id ? res.data.product : p,
        );
        dispatch(setProducts(updatedProducts));
        setOpen(false);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  const deleteProductHandler = async (productId) => {
    try {
      const remainingProducts = products.filter(
        (product) => product._id !== productId,
      );
      const res = await axios.delete(
        `http://localhost:8000/api/v1/product/delete/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);
        dispatch(setProducts(remainingProducts));
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="pl-[320px] pr-10 py-20 min-h-screen bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Product Management</h1>
          <p className="text-gray-500 mt-1 text-sm">View, edit, and manage your store products</p>
        </div>
        <Button
          onClick={() => navigate('/dashboard/add-product')}
          className="bg-pink-600 hover:bg-pink-700 text-white font-semibold transition duration-200 shadow-md flex items-center gap-2 cursor-pointer py-5 px-5 rounded-xl animate-fade-in"
        >
          <Plus className="w-5 h-5" /> Create Product
        </Button>
      </div>

      {/* Top Section */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
        <PaginationSelect 
          itemsPerPage={itemsPerPage} 
          onItemsPerPageChange={(val) => { setItemsPerPage(val); setCurrentPage(1); }} 
        />
        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:w-auto">
        {/* Search */}

        <div className="relative">
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            type="text"
            placeholder="Search Product..."
            className="w-full md:w-[400px] bg-white pr-10 shadow-sm"
          />

          <Search size={18} className="absolute right-3 top-3 text-gray-500" />
        </div>

        {/* Sort */}

        <Select    onValueChange={(value) => setSortOrder(value)}>
          <SelectTrigger className="w-full md:w-[220px] bg-white shadow-sm">
            <SelectValue placeholder="Sort by Price" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectItem value="lowToHigh">Price: Low to High</SelectItem>

              <SelectItem value="highToLow">Price: High to Low</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        </div>
      </div>

      {/* Product List */}

      <div className="grid gap-4">
        {products?.length > 0 ? (
          paginatedProducts.map((product, index) => (
            <Card
              key={index}
              className="p-4 hover:shadow-lg transition duration-300 bg-white rounded-xl border"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Left */}

                <div className="flex items-center gap-4">
                  <img
                    src={
                      product?.productImg?.[0]?.url || product?.productImg?.[0]
                    }
                    alt="product"
                    className="w-24 h-24 object-cover rounded-lg border"
                  />

                  <div>
                    <h1 className="text-lg font-bold text-gray-800">
                      {product?.productName}
                    </h1>
                  </div>
                </div>

                {/* Right */}

                <div className="flex items-center justify-between md:justify-end gap-6">
                  <h1 className="text-xl font-bold text-pink-600">
                    ₹{product?.productPrice}
                  </h1>

                  <div className="flex items-center gap-3">
                    {/* Edit */}

                    <Dialog open={open} onOpenChange={setOpen}>
                      <DialogTrigger asChild>
                        <button
                          onClick={() => {
                            setEditProduct(product);
                            setOpen(true);
                          }}
                          className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
                        >
                          <Edit
                            size={18}
                            className="text-green-600 cursor-pointer"
                          />
                        </button>
                      </DialogTrigger>

                      <DialogContent className="sm:max-w-[700px] h-[90vh] flex flex-col p-0 overflow-hidden">
                        {/* Header */}

                        <DialogHeader className="px-6 pt-6 pb-2 border-b">
                          <DialogTitle>Edit Product</DialogTitle>

                          <DialogDescription>
                            Update your product details.
                          </DialogDescription>
                        </DialogHeader>

                        {/* Scrollable Content */}

                        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
                          {/* Product Name */}

                          <div className="grid gap-2">
                            <Label>Product Name</Label>

                            <Input
                              type="text"
                              value={editProduct?.productName || ""}
                              onChange={handleChange}
                              name="productName"
                              placeholder="Ex-Iphone"
                            />
                          </div>

                          {/* Price */}

                          <div className="grid gap-2">
                            <Label>Price</Label>

                            <Input
                              type="number"
                              value={editProduct?.productPrice || ""}
                              onChange={handleChange}
                              name="productPrice"
                              min="0"
                            />
                          </div>

                          {/* Brand & Category */}

                          <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label>Brand</Label>

                              <Input
                                type="text"
                                value={editProduct?.brand || ""}
                                onChange={handleChange}
                                name="brand"
                                placeholder="Ex-Apple"
                              />
                            </div>

                            <div className="grid gap-2">
                              <Label>Category</Label>

                              <Input
                                type="text"
                                value={editProduct?.category || ""}
                                onChange={handleChange}
                                name="category"
                                placeholder="Ex-Mobile"
                              />
                            </div>
                          </div>

                          {/* Description */}

                          <div className="grid gap-2">
                            <Label>Description</Label>

                            <Textarea
                              name="productDesc"
                              value={editProduct?.productDesc || ""}
                              onChange={handleChange}
                              placeholder="Enter product description"
                              className="min-h-[180px] resize-none"
                            />
                          </div>

                          {/* Image Upload */}

                          <ImageUpload
                            productData={editProduct}
                            setProductData={setEditProduct}
                          />
                        </div>

                        {/* Footer */}

                        <DialogFooter className="border-t bg-white px-6 py-4 sticky bottom-0">
                          <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                          </DialogClose>

                          <Button
                            onClick={handleSave}
                            type="submit"
                            className="bg-pink-600 hover:bg-pink-700"
                          >
                            Save Changes
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <AlertDialog>
                      <AlertDialogTrigger render={<Button variant="outline" />}>
                        <button className="p-2 rounded-full bg-red-100 hover:bg-red-200 transition">
                          <Trash2
                            size={18}
                            className="text-red-600 cursor-pointer"
                          />
                        </button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete your account from our servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => deleteProductHandler(product._id)}
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-20 text-gray-500 text-lg bg-white rounded-xl border">
            No Products Found
          </div>
        )}
      </div>

      <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm">
        <PaginationFooter 
          currentPage={currentPage}
          totalItems={filteredProducts.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default AdminProduct;
