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
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [localPreview, setLocalPreview] = useState<string | null>(null);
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

  const toggleSize = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (JPG, PNG, GIF, etc.)");
      return;
    }

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file);
    setLocalPreview(objectUrl);

    // Clear previous imageUrl while uploading
    setForm((f) => ({ ...f, imageUrl: "" }));
    setErrors((e) => ({ ...e, imageUrl: undefined }));

    uploadImage.mutate(
      { file },
      {
        onSuccess: (result) => {
          setForm((f) => ({ ...f, imageUrl: result.url }));
          toast.success("Image uploaded successfully!");
        },
        onError: (err) => {
          setLocalPreview(null);
          setForm((f) => ({ ...f, imageUrl: "" }));
          toast.error(err.message || "Image upload failed. Please try again.");
        },
      },
    );
  };

  const handleRemoveImage = () => {
    setLocalPreview(null);
    setForm((f) => ({ ...f, imageUrl: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
    uploadImage.reset();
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
    if (!form.imageUrl.trim())
      newErrors.imageUrl = uploadImage.isPending
        ? "Please wait for the image to finish uploading"
        : "A product image is required — please upload a photo";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadImage.isPending) {
      toast.warning("Please wait for the image to finish uploading");
      return;
    }
    if (!validate()) return;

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
          imageUrl: form.imageUrl.trim(),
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
          imageUrl: form.imageUrl.trim(),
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

  const isPending = createProduct.isPending || updateProduct.isPending;
  const resolveImageUrl = (url: string): string => {
    if (!url) return "/assets/images/placeholder.svg";
    if (url.startsWith("/images/")) return `${window.location.origin}${url}`;
    return url;
  };
  const previewSrc =
    localPreview ?? (form.imageUrl ? resolveImageUrl(form.imageUrl) : null);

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
          {/* Product Image Upload */}
          <div className="admin-card p-6">
            <h2 className="font-display font-semibold text-slate-700 mb-4">
              Product Image
            </h2>

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              data-ocid="product-image-file-input"
              onChange={handleFileChange}
            />

            {!previewSrc ? (
              /* Upload drop zone */
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-slate-300 rounded-xl p-10 flex flex-col items-center gap-3 text-slate-400 hover:border-indigo-400 hover:text-indigo-500 hover:bg-indigo-50/40 transition-colors cursor-pointer"
                data-ocid="product-image-upload-zone"
              >
                <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center">
                  <Upload size={24} />
                </div>
                <div className="text-center">
                  <p className="font-medium text-sm text-slate-600">
                    Tap to choose a photo from your device
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    JPG, PNG, GIF — up to any size
                  </p>
                </div>
              </button>
            ) : (
              /* Preview + replace */
              <div className="space-y-3">
                <div className="relative w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={previewSrc}
                    alt="Product preview"
                    className="w-full max-h-64 object-contain"
                  />
                  {/* Uploading overlay */}
                  {uploadImage.isPending && (
                    <div className="absolute inset-0 bg-white/70 flex flex-col items-center justify-center gap-2">
                      <div className="w-8 h-8 rounded-full border-[3px] border-indigo-200 border-t-indigo-600 animate-spin" />
                      <p className="text-sm font-medium text-indigo-600">
                        Uploading…
                      </p>
                    </div>
                  )}
                  {/* Remove button */}
                  {!uploadImage.isPending && (
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                      aria-label="Remove image"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Upload success badge */}
                {form.imageUrl && !uploadImage.isPending && (
                  <p className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                    Image uploaded successfully
                  </p>
                )}

                {/* Replace button */}
                {!uploadImage.isPending && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-2 text-slate-600"
                    onClick={() => fileInputRef.current?.click()}
                    data-ocid="product-image-replace-btn"
                  >
                    <ImageIcon size={14} />
                    Replace photo
                  </Button>
                )}
              </div>
            )}

            {errors.imageUrl && (
              <p className="text-xs text-red-500 mt-2">{errors.imageUrl}</p>
            )}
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
              disabled={isPending || uploadImage.isPending}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold gap-2 min-w-[120px]"
              data-ocid="product-submit-btn"
            >
              {isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Saving...
                </span>
              ) : uploadImage.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Uploading...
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
