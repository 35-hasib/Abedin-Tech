"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, Download, Save, Palette, Type } from "lucide-react";

interface ProductCustomization {
  id: number;
  product_id: string;
  text_overlay: string;
  image_path?: string;
  created_at: string;
}

export default function ProductCustomizationPage() {
  const [customizations, setCustomizations] = useState<ProductCustomization[]>([]);
  const [loading, setLoading] = useState(true);
  const [textOverlay, setTextOverlay] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("tshirt");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_BASE = "http://localhost:8000";

  // Mock product images
  const productImages = {
    tshirt: "/api/placeholder/400/400",
    mug: "/api/placeholder/300/300",
    poster: "/api/placeholder/500/700"
  };

  useEffect(() => {
    fetchCustomizations();
  }, []);

  const fetchCustomizations = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/product-customization/`);
      const data = await response.json();
      setCustomizations(data);
    } catch (error) {
      console.error("Error fetching customizations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const drawTextOverlay = () => {
    const canvas = canvasRef.current;
    if (!canvas || !textOverlay) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas size based on product
    const dimensions = getProductDimensions();
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    // Create a simple product mockup
    ctx.fillStyle = "#f0f0f0";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add product border
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

    // Add text overlay
    ctx.fillStyle = "#000";
    ctx.font = "bold 24px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Add text shadow for better visibility
    ctx.fillStyle = "#fff";
    ctx.fillText(textOverlay, canvas.width / 2 + 2, canvas.height / 2 + 2);
    
    // Add main text
    ctx.fillStyle = "#000";
    ctx.fillText(textOverlay, canvas.width / 2, canvas.height / 2);
  };

  const getProductDimensions = () => {
    switch (selectedProduct) {
      case "tshirt":
        return { width: 400, height: 400 };
      case "mug":
        return { width: 300, height: 300 };
      case "poster":
        return { width: 500, height: 700 };
      default:
        return { width: 400, height: 400 };
    }
  };

  const saveCustomization = async () => {
    if (!textOverlay.trim()) {
      alert("Please enter text for the overlay");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("product_id", selectedProduct);
      formData.append("text_overlay", textOverlay);

      const response = await fetch(`${API_BASE}/api/product-customization/create`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setTextOverlay("");
        fetchCustomizations();
        alert("Customization saved successfully!");
      }
    } catch (error) {
      console.error("Error saving customization:", error);
      alert("Error saving customization");
    }
  };

  const downloadPreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement("a");
    link.download = `custom-${selectedProduct}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  useEffect(() => {
    if (isPreviewMode) {
      drawTextOverlay();
    }
  }, [textOverlay, selectedProduct, isPreviewMode]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Product Customization</h1>
        <button
          onClick={() => setIsPreviewMode(!isPreviewMode)}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Palette className="h-4 w-4" />
          {isPreviewMode ? "Hide Preview" : "Show Preview"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customization Form */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Type className="h-5 w-5" />
            Customize Your Product
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Product
              </label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="tshirt">T-Shirt</option>
                <option value="mug">Coffee Mug</option>
                <option value="poster">Poster</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Text Overlay
              </label>
              <input
                type="text"
                value={textOverlay}
                onChange={(e) => setTextOverlay(e.target.value)}
                placeholder="Enter your custom text..."
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Custom Image (Optional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={saveCustomization}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Save className="h-4 w-4" />
                Save Design
              </button>
              <button
                onClick={downloadPreview}
                className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Preview</h2>
          
          {isPreviewMode ? (
            <div className="flex justify-center">
              <canvas
                ref={canvasRef}
                className="border border-gray-300 rounded-md max-w-full h-auto"
                style={{ maxWidth: "100%", height: "auto" }}
              />
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-100 rounded-md">
              <div className="text-center text-gray-500">
                <Palette className="h-12 w-12 mx-auto mb-2" />
                <p>Click "Show Preview" to see your design</p>
              </div>
            </div>
          )}

          {previewImage && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Uploaded Image:</h3>
              <img
                src={previewImage}
                alt="Uploaded"
                className="w-full h-32 object-cover rounded-md"
              />
            </div>
          )}
        </div>
      </div>

      {/* My Designs */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">My Designs</h2>
        </div>
        <div className="p-6">
          {customizations.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No customizations yet. Create your first design above!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {customizations.map((customization) => (
                <div key={customization.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="aspect-square bg-gray-100 rounded-md mb-3 flex items-center justify-center">
                    {customization.image_path ? (
                      <img
                        src={`${API_BASE}/${customization.image_path}`}
                        alt="Customization"
                        className="w-full h-full object-cover rounded-md"
                      />
                    ) : (
                      <div className="text-center text-gray-500">
                        <Type className="h-8 w-8 mx-auto mb-2" />
                        <p className="text-sm">{customization.text_overlay}</p>
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    <p><strong>Product:</strong> {customization.product_id}</p>
                    <p><strong>Text:</strong> {customization.text_overlay}</p>
                    <p><strong>Created:</strong> {new Date(customization.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
