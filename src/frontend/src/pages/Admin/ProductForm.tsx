import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useParams } from "@tanstack/react-router";
import { ArrowLeft, ImageIcon, Upload, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Variant_clothes_shoes_underwear,
  Variant_female_male_unisex,
} from "../../backend";
import {
  useAdminCreateProduct,
  useAdminProducts,
  useAdminUpdateProduct,
  useAdminUploadImage,
} from "../../hooks/useAdminQueries";
import { useAdminStore } from "../../store/adminStore";

const CLOTHING_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOE_SIZES = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];

interface FormState {
  name: string;
  description: string;
  price: string;
  category: Variant_clothes_shoes_underwear | "";
  gender: Variant_female_male_unisex | "";
  sizes: string[];
  colors: string;
  inStock: boolean;
  imageUrl: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  description: "",
  price: "",
  category: "",
  gender: "",
  sizes: [],
  colors: "",
  inStock: true,
  imageUrl: "",
};

export function ProductForm() {
  const params = useParams({ strict: false }) as { id?: string };
  const isEdit = !!params.id;
  const productId = params.id ? BigInt(params.id) : null;

  const { isAuthenticated } = useAdminStore();
  const authenticated = isAuthenticated();

  const { data: products } = useAdminProducts();
  const createProduct = useAdminCreateProduct();
  const updateProduct = useAdminUpdateProduct();
  const uploadImage = useAdminUploadImage();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pre-fill form on edit
  useEffect(() => {
    if (isEdit && products && productId !== null) {
      const product = products.find((p) => p.id === productId);
      if (product) {
        setForm({
          name: product.name,
          description: product.description,
          price: String(product.price),
          category: product.category as Variant_clothes_shoes_underwear,
          gender: product.gender as Variant_female_male_unisex,
          sizes: product.sizes,
          colors: product.colors.join(", "),
          inStock: product.inStock,
          imageUrl: product.imageUrl,
        });
        if (product.imageUrl) setImagePreview(product.imageUrl);
      }
    }
  }, [isEdit, products, productId]);

  // Auth guard after hooks
  if (!authenticated) {
    window.location.href = "/admin";
    return null;
  }

  const availableSizes =
    form.category === Variant_clothes_shoes_underwear.shoes
      ? SHOE_SIZES
      : [...CLOTHING_SIZES];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const toggleSize = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (
      !form.price ||
      Number.isNaN(Number(form.price)) ||
      Number(form.price) <= 0
    )
      newErrors.price = "Valid price is required";
    if (!form.category) newErrors.category = "Category is required";
    if (!form.gender) newErrors.gender = "Gender is required";
    if (form.sizes.length === 0)
      newErrors.sizes = "At least one size is required";
    if (!form.imageUrl && !imageFile)
      newErrors.imageUrl = "Product image is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    let finalImageUrl = form.imageUrl;

    if (imageFile) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const data = new Uint8Array(arrayBuffer);
      try {
        finalImageUrl = await new Promise<string>((resolve, reject) => {
          uploadImage.mutate(
            { mimeType: imageFile.type, data },
            { onSuccess: resolve, onError: reject },
          );
        });
      } catch {
        toast.error("Failed to upload image. Please try again.");
        return;
      }
    }

    const colors = form.colors
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    if (isEdit && productId !== null) {
      updateProduct.mutate(
        {
          id: productId,
          name: form.name.trim(),
          description: form.description.trim(),
          price: BigInt(Math.round(Number(form.price))),
          category: form.category as Variant_clothes_shoes_underwear,
          gender: form.gender as Variant_female_male_unisex,
          sizes: form.sizes,
          colors,
          imageUrl: finalImageUrl,
          inStock: form.inStock,
        },
        {
          onSuccess: () => {
            toast.success("Product updated successfully");
            window.location.href = "/admin/dashboard";
          },
          onError: (err) =>
            toast.error(err.message || "Failed to update product"),
        },
      );
    } else {
      createProduct.mutate(
        {
          name: form.name.trim(),
          description: form.description.trim(),
          price: BigInt(Math.round(Number(form.price))),
          category: form.category as Variant_clothes_shoes_underwear,
          gender: form.gender as Variant_female_male_unisex,
          sizes: form.sizes,
          colors,
          imageUrl: finalImageUrl,
          inStock: form.inStock,
        },
        {
          onSuccess: () => {
            toast.success("Product created successfully");
            window.location.href = "/admin/dashboard";
          },
          onError: (err) =>
            toast.error(err.message || "Failed to create product"),
        },
      );
    }
  };

  const isPending =
    createProduct.isPending || updateProduct.isPending || uploadImage.isPending;

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <a href="/admin/dashboard">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-slate-500 hover:text-slate-800 -ml-2"
            >
              <ArrowLeft size={16} />
              Back
            </Button>
          </a>
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-800">
              {isEdit ? "Edit Product" : "Add New Product"}
            </h1>
            <p className="text-slate-500 text-sm mt-0.5">
              {isEdit
                ? "Update product details"
                : "Create a new product for your store"}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
          data-ocid="product-form"
        >
          {/* Image Upload */}
          <div className="admin-card p-6">
            <h2 className="font-display font-semibold text-slate-700 mb-4">
              Product Image
            </h2>
            <div className="flex items-start gap-5">
              <button
                type="button"
                className="w-28 h-32 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden shrink-0 cursor-pointer hover:border-indigo-300 transition-smooth"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Select product image"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-slate-400">
                    <ImageIcon size={24} />
                    <span className="text-xs">No image</span>
                  </div>
                )}
              </button>
              <div className="flex-1 space-y-3">
                <input
                  ref={fileInputRef}
                  id="product-image-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  data-ocid="product-image-input"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-2 border-slate-300"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} />
                  {imagePreview ? "Change Image" : "Upload Image"}
                </Button>
                {imagePreview && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-red-500 hover:text-red-600 ml-2"
                    onClick={() => {
                      setImagePreview("");
                      setImageFile(null);
                      setForm((f) => ({ ...f, imageUrl: "" }));
                    }}
                  >
                    <X size={14} />
                    Remove
                  </Button>
                )}
                <p className="text-xs text-slate-400">
                  JPG, PNG or WebP. Recommended: 600×800px
                </p>
                {errors.imageUrl && (
                  <p className="text-xs text-red-500">{errors.imageUrl}</p>
                )}
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div className="admin-card p-6 space-y-5">
            <h2 className="font-display font-semibold text-slate-700">
              Product Details
            </h2>

            <div className="space-y-2">
              <Label htmlFor="product-name">Product Name</Label>
              <Input
                id="product-name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Classic Linen Shirt"
                data-ocid="product-name-input"
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-description">Description</Label>
              <Textarea
                id="product-description"
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                placeholder="Describe your product..."
                rows={3}
                data-ocid="product-description-input"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-price">Price (₦)</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium pointer-events-none">
                  ₦
                </span>
                <Input
                  id="product-price"
                  type="number"
                  min="0"
                  step="100"
                  value={form.price}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, price: e.target.value }))
                  }
                  placeholder="0"
                  className="pl-7"
                  data-ocid="product-price-input"
                />
              </div>
              {errors.price && (
                <p className="text-xs text-red-500">{errors.price}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="product-category-select">Category</Label>
                <Select
                  value={form.category}
                  onValueChange={(v) =>
                    setForm((f) => ({
                      ...f,
                      category: v as Variant_clothes_shoes_underwear,
                      sizes: [],
                    }))
                  }
                >
                  <SelectTrigger
                    id="product-category-select"
                    data-ocid="product-category-select"
                  >
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Variant_clothes_shoes_underwear.clothes}>
                      Clothes
                    </SelectItem>
                    <SelectItem value={Variant_clothes_shoes_underwear.shoes}>
                      Shoes
                    </SelectItem>
                    <SelectItem
                      value={Variant_clothes_shoes_underwear.underwear}
                    >
                      Underwear
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-xs text-red-500">{errors.category}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-gender-select">Gender</Label>
                <Select
                  value={form.gender}
                  onValueChange={(v) =>
                    setForm((f) => ({
                      ...f,
                      gender: v as Variant_female_male_unisex,
                    }))
                  }
                >
                  <SelectTrigger
                    id="product-gender-select"
                    data-ocid="product-gender-select"
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={Variant_female_male_unisex.female}>
                      Female
                    </SelectItem>
                    <SelectItem value={Variant_female_male_unisex.male}>
                      Male
                    </SelectItem>
                    <SelectItem value={Variant_female_male_unisex.unisex}>
                      Unisex
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p className="text-xs text-red-500">{errors.gender}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Available Sizes</Label>
              <div className="flex flex-wrap gap-3">
                {availableSizes.map((size) => (
                  <label
                    key={size}
                    htmlFor={`size-${size}`}
                    className="flex items-center gap-1.5 cursor-pointer select-none"
                  >
                    <Checkbox
                      id={`size-${size}`}
                      checked={form.sizes.includes(size)}
                      onCheckedChange={() => toggleSize(size)}
                      data-ocid={`size-checkbox-${size}`}
                    />
                    <span className="text-sm text-slate-700">{size}</span>
                  </label>
                ))}
              </div>
              {errors.sizes && (
                <p className="text-xs text-red-500">{errors.sizes}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-colors">Colors (comma-separated)</Label>
              <Input
                id="product-colors"
                value={form.colors}
                onChange={(e) =>
                  setForm((f) => ({ ...f, colors: e.target.value }))
                }
                placeholder="e.g. Black, White, Navy"
                data-ocid="product-colors-input"
              />
              <p className="text-xs text-slate-400">
                Separate multiple colors with commas
              </p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <Switch
                id="product-instock"
                checked={form.inStock}
                onCheckedChange={(v) => setForm((f) => ({ ...f, inStock: v }))}
                data-ocid="product-instock-toggle"
              />
              <Label htmlFor="product-instock" className="cursor-pointer">
                In Stock
              </Label>
              <span className="text-xs text-slate-400">
                {form.inStock
                  ? "Visible and purchasable by customers"
                  : "Hidden from storefront"}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 justify-end">
            <a href="/admin/dashboard">
              <Button
                type="button"
                variant="outline"
                data-ocid="product-cancel-btn"
              >
                Cancel
              </Button>
            </a>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold gap-2 min-w-[120px]"
              data-ocid="product-submit-btn"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  {uploadImage.isPending ? "Uploading..." : "Saving..."}
                </span>
              ) : isEdit ? (
                "Save Changes"
              ) : (
                "Create Product"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
