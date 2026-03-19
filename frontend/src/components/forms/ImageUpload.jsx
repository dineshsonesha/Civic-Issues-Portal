import { useState } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";

export function ImageUpload({ image, onImageChange, error }) {
  const [preview, setPreview] = useState(image ? URL.createObjectURL(image) : null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB");
      return;
    }

    onImageChange(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-slate-800">
        Evidence Photo
        <span className="ml-1 text-slate-500">(Optional)</span>
      </label>

      {preview ? (
        <div className="relative overflow-hidden rounded-lg border-2 border-slate-300">
          <img src={preview} alt="Preview" className="h-48 w-full object-cover" />
          <button
            type="button"
            onClick={() => {
              onImageChange(null);
              setPreview(null);
            }}
            className="absolute right-2 top-2 rounded-full bg-red-500 p-2 text-white transition hover:bg-red-600"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-2">
            <p className="text-xs text-white">{image?.name}</p>
          </div>
        </div>
      ) : (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`rounded-lg border-2 border-dashed p-6 text-center transition ${
            dragActive ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50 hover:border-slate-400"
          }`}
        >
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFile(e.target.files?.[0])}
            className="hidden"
            id="image-input"
          />
          <label htmlFor="image-input" className="flex flex-col items-center gap-2 cursor-pointer">
            <ImageIcon className="h-8 w-8 text-slate-400" />
            <div>
              <p className="text-sm font-medium text-slate-700">Drag & drop or click to upload</p>
              <p className="text-xs text-slate-500">JPG, PNG up to 5MB</p>
            </div>
          </label>
        </div>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
