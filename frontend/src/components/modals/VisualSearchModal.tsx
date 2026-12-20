import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Upload, Sparkles, Image as ImageIcon } from 'lucide-react';

interface VisualSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_SEARCHES = [
  { label: 'Kundan Choker', term: 'Kundan Choker' },
  { label: 'Polki Rani Haar', term: 'Rani Haar' },
  { label: 'Temple Necklace', term: 'Temple' },
];

export const VisualSearchModal: React.FC<VisualSearchModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSearchImage = () => {
    onClose();
    navigate('/shop?search=Kundan');
  };

  const handleSampleClick = (term: string) => {
    onClose();
    navigate(`/shop?search=${encodeURIComponent(term)}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" />

      <div className="relative w-full max-w-lg bg-[#FAF6EF] border border-[#C6A15B]/35 rounded-[4px] shadow-2xl overflow-hidden z-10 animate-fade-in">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#C6A15B]/35 flex items-center justify-between bg-[#FAF6EF]">
          <div>
            <h3 className="font-serif text-2xl font-normal text-[#4A291C]">
              Find Jewellery by Image
            </h3>
            <p className="text-xs text-[#70432E] mt-0.5 font-sans">
              Upload a jewellery image and discover similar styles.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 text-[#70432E] hover:text-[#4A291C] rounded transition-colors"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Upload Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-[4px] p-8 text-center cursor-pointer transition-all duration-200 ${
              isDragging
                ? 'border-[#C6A15B] bg-[#FAF6EF]'
                : 'border-[#C6A15B]/35 hover:border-[#C6A15B] bg-[#FAF6EF]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
            />

            {previewUrl ? (
              <div className="space-y-3">
                <img
                  src={previewUrl}
                  alt="Search preview"
                  className="w-32 h-32 object-cover rounded mx-auto border border-[#C6A15B]/35"
                />
                <p className="text-xs text-[#4A291C] font-medium truncate">
                  {selectedFile?.name}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#FAF6EF] border border-[#C6A15B]/35 flex items-center justify-center mx-auto text-[#C6A15B]">
                  <Upload className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#4A291C] uppercase tracking-wider">
                    Drag &amp; Drop Image Here
                  </p>
                  <p className="text-[11px] text-[#70432E]">
                    or click to browse JPG, PNG, WEBP files
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          {selectedFile && (
            <button
              type="button"
              onClick={handleSearchImage}
              className="w-full py-3 bg-[#4A291C] hover:bg-[#C6A15B] text-white text-xs font-medium uppercase tracking-[0.18em] transition-colors rounded-[2px] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Search Matching Designs</span>
            </button>
          )}

          {/* Sample Searches */}
          <div className="pt-2 border-t border-[#C6A15B]/35">
            <span className="text-[10px] uppercase tracking-[0.18em] font-medium text-[#C6A15B] block mb-2.5">
              Sample Searches
            </span>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_SEARCHES.map((sample) => (
                <button
                  key={sample.label}
                  type="button"
                  onClick={() => handleSampleClick(sample.term)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF6EF] hover:bg-white text-[#4A291C] hover:text-[#C6A15B] border border-[#C6A15B]/35 hover:border-[#C6A15B] rounded text-xs transition-colors font-sans"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-[#C6A15B] stroke-[1.5]" />
                  <span>{sample.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
