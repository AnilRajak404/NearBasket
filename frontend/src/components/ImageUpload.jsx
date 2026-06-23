import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { X } from "lucide-react";

export const ImageUpload = ({ productData, setProductData }) => {

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);

    if (files.length) {
      setProductData((prev) => ({
        ...prev,
        productImg: [...(prev.productImg || []), ...files],
      }));
    }
  };

  const removeImage = (index) => {
    setProductData((prev) => ({
      ...prev,
      productImg: prev.productImg.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="grid gap-2">

      <Label>Product Images</Label>

      <Input
        type="file"
        className="hidden"
        id="file-upload"
        accept="image/*"
        multiple
        onChange={handleFiles}
      />

      <Button variant="outline">
        <label htmlFor="file-upload" className="cursor-pointer">
          Upload Images
        </label>
      </Button>

      {/* image preview */}

      {productData?.productImg?.length > 0 && (
        <div className="grid grid-cols-2 mt-2 sm:grid-cols-3 gap-4">

          {productData?.productImg?.map((file, idx) => {

            let preview = "";

            if (file instanceof File) {
              preview = URL.createObjectURL(file);
            } else if (typeof file === "string") {
              preview = file;
            } else if (file?.url) {
              preview = file.url;
            }

            return (
              <Card
                key={idx}
                className="relative group overflow-hidden"
              >
                <CardContent className="p-2">

                  <img
                    src={preview}
                    alt=""
                    width={200}
                    height={200}
                    className="w-full h-32 object-cover rounded-md"
                  />

                  {/* remove button */}

                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>

                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ImageUpload;