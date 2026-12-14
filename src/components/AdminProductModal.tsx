import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  Candle,
  CandleCollection,
  formatINR,
  STANDARD_CARE_TABS,
} from '../data/candles';
import { ManagedCandle } from '../data/storeState';

export interface ProductFormResult {
  isNew: boolean;
  candle: Candle;
  available: boolean;
}

interface AdminProductModalProps {
  existingCandle: ManagedCandle | null;
  nextProductNumber: string;
  onSave: (result: ProductFormResult) => void;
  onClose: () => void;
}

interface ImageSlot {
  url: string;
  label: string;
}

interface VariantDraft {
  name: string;
  colorHex: string;
  image: string;
}

const COLLECTION_OPTIONS: { label: string; value: CandleCollection }[] = [
  { label: 'Festive Collection', value: 'Festive Collection' },
  { label: 'Sculptural Collection', value: 'Sculptural Collection' },
  { label: 'Gift Sets (Premium Gift Collection)', value: 'Premium Gift Collection' },
  { label: 'Botanical', value: 'Botanical' },
  { label: 'Woody & Amber', value: 'Woody & Amber' },
  { label: 'Floral & Citrus', value: 'Floral & Citrus' },
];

const DEFAULT_IMAGE_LABELS = [
  'Image 1: Studio Hero',
  'Image 2: Lit Ambiance',
  'Image 3: Macro Detail',
  'Image 4: Packaging View',
  'Image 5: Lifestyle View',
];

function slugifyTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `glorya-candle-${Date.now()}`
  );
}

/**
 * Compresses uploaded image files into clean JPEG data URLs so photos render immediately
 * and stay safely within browser storage limits.
 */
function readAndCompressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function AdminProductModal({
  existingCandle,
  nextProductNumber,
  onSave,
  onClose,
}: AdminProductModalProps) {
  const isNew = !existingCandle;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const initialCollections = (): CandleCollection[] => {
    if (!existingCandle) return ['Festive Collection'];
    const set = new Set<CandleCollection>([existingCandle.collection]);
    for (const sec of existingCandle.secondaryCollections ?? []) {
      set.add(sec);
    }
    return Array.from(set);
  };

  const initialImages = (): ImageSlot[] => {
    if (!existingCandle) return [];
    const urls =
      existingCandle.galleryImages && existingCandle.galleryImages.length > 0
        ? existingCandle.galleryImages
        : existingCandle.image
          ? [existingCandle.image]
          : [];
    return urls.slice(0, 5).map((url, idx) => ({
      url,
      label:
        existingCandle.galleryLabels?.[idx] ??
        DEFAULT_IMAGE_LABELS[idx] ??
        `Image ${idx + 1}`,
    }));
  };

  const initialVariants = (): VariantDraft[] => {
    if (!existingCandle) return [];
    if (existingCandle.variantSwatches && existingCandle.variantSwatches.length > 0) {
      return existingCandle.variantSwatches.map((v) => ({
        name: v.name,
        colorHex: v.colorHex,
        image: v.image ?? '',
      }));
    }
    if (existingCandle.fragranceVariants && existingCandle.fragranceVariants.length > 0) {
      return existingCandle.fragranceVariants.map((name, idx) => ({
        name,
        colorHex: idx % 2 === 0 ? '#064E3B' : '#D8C3A5',
        image: existingCandle.galleryImages?.[idx] ?? '',
      }));
    }
    return [];
  };

  const findSpecRow = (keyword: string): string => {
    const row = existingCandle?.specRows?.find((r) =>
      r.label.toLowerCase().includes(keyword.toLowerCase())
    );
    return row?.value ?? '';
  };

  // Section 1: Basic Info
  const [productNumber, setProductNumber] = useState(
    existingCandle?.number ?? nextProductNumber
  );
  const [name, setName] = useState(existingCandle?.name ?? '');
  const [selectedCollections, setSelectedCollections] =
    useState<CandleCollection[]>(initialCollections);
  const [scentProfile, setScentProfile] = useState(
    existingCandle?.scentSummary ?? existingCandle?.fragrance ?? ''
  );
  const [available, setAvailable] = useState(existingCandle?.available ?? true);

  // Section 2: Pricing & Discount
  const [originalPrice, setOriginalPrice] = useState(
    existingCandle?.originalPrice ? String(existingCandle.originalPrice) : ''
  );
  const [sellingPrice, setSellingPrice] = useState(
    existingCandle ? String(existingCandle.price) : ''
  );

  // Section 3: Multi-Image Manager (Up to 5)
  const [images, setImages] = useState<ImageSlot[]>(initialImages);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [uploadBusy, setUploadBusy] = useState(false);

  // Section 4: Complete Product Content
  const [shortSubtitle, setShortSubtitle] = useState(
    existingCandle?.shortSummary ?? existingCandle?.tagline ?? ''
  );
  const [fullDescription, setFullDescription] = useState(
    existingCandle?.description.join('\n\n') ?? ''
  );
  const [topNotes, setTopNotes] = useState(existingCandle?.scentPyramid.top ?? '');
  const [heartNotes, setHeartNotes] = useState(existingCandle?.scentPyramid.heart ?? '');
  const [baseNotes, setBaseNotes] = useState(existingCandle?.scentPyramid.base ?? '');

  // Specs
  const [dimensions, setDimensions] = useState(existingCandle?.specs.dimensions ?? '');
  const [netWaxWeight, setNetWaxWeight] = useState(existingCandle?.specs.netWeight ?? '');
  const [totalWeight, setTotalWeight] = useState(findSpecRow('total'));
  const [burnTime, setBurnTime] = useState(existingCandle?.specs.burnTime ?? '');
  const [wicks, setWicks] = useState(existingCandle?.specs.wick ?? '');
  const [waxComposition, setWaxComposition] = useState(existingCandle?.specs.wax ?? '');
  const [vesselMaterial, setVesselMaterial] = useState(existingCandle?.specs.vessel ?? '');

  // Care & Safety
  const [careInstructions, setCareInstructions] = useState(
    existingCandle?.careList?.join('\n') ??
      'Trim the cotton wick to 5 mm before each lighting for a clean, soot-free flame.\nAllow the wax pool to reach the vessel edge on the first burn (2–3 hours).\nPlace on a heat-resistant surface away from drafts, children, and pets.'
  );

  // Section 5: Optional Variant Manager
  const [variants, setVariants] = useState<VariantDraft[]>(initialVariants);
  const [quickVariantInput, setQuickVariantInput] = useState('');
  const [formError, setFormError] = useState('');

  const parsedMRP = Number(originalPrice) || 0;
  const parsedPrice = Number(sellingPrice) || 0;
  const computedDiscountPct =
    parsedMRP > parsedPrice && parsedPrice > 0
      ? Math.round(((parsedMRP - parsedPrice) / parsedMRP) * 100)
      : 0;
  const computedSavings =
    parsedMRP > parsedPrice && parsedPrice > 0 ? parsedMRP - parsedPrice : 0;

  const toggleCollection = (col: CandleCollection) => {
    setSelectedCollections((prev) => {
      if (prev.includes(col)) {
        return prev.length > 1 ? prev.filter((c) => c !== col) : prev;
      }
      return [...prev, col];
    });
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    if (images.length >= 5) {
      setFormError('Maximum 5 images allowed per product.');
      return;
    }
    setImages((prev) => [
      ...prev,
      {
        url: trimmed,
        label: DEFAULT_IMAGE_LABELS[prev.length] ?? `Image ${prev.length + 1}`,
      },
    ]);
    setImageUrlInput('');
    setFormError('');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const remainingSlots = 5 - images.length;
    if (remainingSlots <= 0) {
      setFormError('Maximum 5 images allowed per product. Remove one to upload another.');
      return;
    }
    setUploadBusy(true);
    setFormError('');
    try {
      const selectedFiles = Array.from(files).slice(0, remainingSlots);
      const encoded = await Promise.all(selectedFiles.map((f) => readAndCompressImage(f)));
      setImages((prev) => {
        const next = [...prev];
        encoded.forEach((url) => {
          next.push({
            url,
            label: DEFAULT_IMAGE_LABELS[next.length] ?? `Image ${next.length + 1}`,
          });
        });
        return next.slice(0, 5);
      });
    } catch {
      setFormError('Could not process one of the selected image files. Please try JPEG or PNG.');
    } finally {
      setUploadBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    setImages((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return copy;
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      { name: '', colorHex: '#064E3B', image: '' },
    ]);
  };

  const updateVariant = (idx: number, patch: Partial<VariantDraft>) => {
    setVariants((prev) =>
      prev.map((v, i) => (i === idx ? { ...v, ...patch } : v))
    );
  };

  const removeVariant = (idx: number) => {
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleQuickAddVariants = () => {
    const names = quickVariantInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (names.length === 0) return;
    setVariants((prev) => {
      const existingLower = new Set(prev.map((v) => v.name.trim().toLowerCase()));
      const additions: VariantDraft[] = names
        .filter((n) => !existingLower.has(n.toLowerCase()))
        .map((n, idx) => ({
          name: n,
          colorHex: (prev.length + idx) % 2 === 0 ? '#064E3B' : '#D8C3A5',
          image: '',
        }));
      return [...prev, ...additions];
    });
    setQuickVariantInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Product Title is required.');
      return;
    }
    if (parsedPrice <= 0) {
      setFormError('Please enter a valid Final Selling Price (₹).');
      return;
    }

    const primaryCollection = selectedCollections[0] ?? 'Festive Collection';
    const secondaryCollections = selectedCollections.slice(1);

    const paragraphs = fullDescription
      .split(/\n{2,}|\r\n\r\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const parsedCare = careInstructions
      .split('\n')
      .map((line) => line.replace(/^[-•*]\s*/, '').trim())
      .filter(Boolean);

    const validVariants = variants.filter((v) => v.name.trim().length > 0);
    const galleryUrls = images.map((img) => img.url).filter(Boolean);
    const galleryLabels = images.map((img) => img.label.trim() || 'Product View');

    const specRows: { label: string; value: string }[] = [
      { label: 'Brand', value: 'GLORYA' },
      { label: 'Collection', value: selectedCollections.join(' · ') },
      ...(dimensions.trim() ? [{ label: 'Dimensions', value: dimensions.trim() }] : []),
      ...(netWaxWeight.trim() ? [{ label: 'Net Wax Weight', value: netWaxWeight.trim() }] : []),
      ...(totalWeight.trim() ? [{ label: 'Total Product Weight', value: totalWeight.trim() }] : []),
      ...(burnTime.trim() ? [{ label: 'Estimated Burn Time', value: burnTime.trim() }] : []),
      ...(wicks.trim() ? [{ label: 'Wicks', value: wicks.trim() }] : []),
      ...(waxComposition.trim() ? [{ label: 'Wax Composition', value: waxComposition.trim() }] : []),
      ...(vesselMaterial.trim() ? [{ label: 'Vessel Material', value: vesselMaterial.trim() }] : []),
      { label: 'Handmade', value: 'Yes' },
    ];

    const finalCandle: Candle = {
      id: existingCandle?.id ?? `glorya-custom-${Date.now()}`,
      slug: existingCandle?.slug ?? slugifyTitle(name.trim()),
      number: productNumber.trim() || nextProductNumber,
      name: name.trim(),
      brand: 'GLORYA',
      productType: existingCandle?.productType ?? 'Hand-Poured Artisanal Candle',
      collection: primaryCollection,
      secondaryCollections: secondaryCollections.length > 0 ? secondaryCollections : undefined,
      price: parsedPrice,
      originalPrice: parsedMRP > parsedPrice ? parsedMRP : undefined,
      tagline: shortSubtitle.trim() || `${name.trim()} — Handcrafted by GLORYA.`,
      fragrance: scentProfile.trim() || 'Signature Botanical Blend',
      scentSummary: scentProfile.trim() || 'Signature Botanical Blend',
      shortSummary: shortSubtitle.trim() || undefined,
      scentPyramid: {
        top: topNotes.trim() || 'Bright Botanical Accord',
        heart: heartNotes.trim() || 'Warm Spiced Heart',
        base: baseNotes.trim() || 'Soft Woods & Amber',
      },
      description:
        paragraphs.length > 0
          ? paragraphs
          : [
              shortSubtitle.trim() ||
                `Hand-poured in small batches at the GLORYA studio, ${name.trim()} delivers a clean, lasting aromatic glow.`,
            ],
      highlights: existingCandle?.highlights ?? [
        '100% hand-poured in small batches by GLORYA',
        scentProfile.trim() ? `Fragrance Profile: ${scentProfile.trim()}` : 'Fine botanical fragrance blend',
        burnTime.trim() ? `Estimated burn time: ${burnTime.trim()}` : 'Clean, steady burn',
      ],
      specs: {
        burnTime: burnTime.trim() || '25–30 hours',
        wax: waxComposition.trim() || 'Natural soy-botanical wax blend',
        wick: wicks.trim() || 'Lead-free braided cotton wick',
        netWeight: netWaxWeight.trim() || '180 g',
        vessel: vesselMaterial.trim() || 'Handcrafted reusable vessel',
        dimensions: dimensions.trim() || 'Standard Studio Size',
      },
      specRows,
      careTabs: existingCandle?.careTabs ?? STANDARD_CARE_TABS,
      careList: parsedCare.length > 0 ? parsedCare : undefined,
      artisanNote:
        existingCandle?.artisanNote ??
        'Hand-poured and finished by artisans; subtle natural variations make each piece unique.',
      image: galleryUrls[0] ?? existingCandle?.image,
      galleryImages: galleryUrls.length > 0 ? galleryUrls : existingCandle?.galleryImages,
      galleryLabels: galleryLabels.length > 0 ? galleryLabels : existingCandle?.galleryLabels,
      fragranceVariants:
        validVariants.length > 0 ? validVariants.map((v) => v.name.trim()) : undefined,
      variantSwatches:
        validVariants.length > 0
          ? validVariants.map((v) => ({
              name: v.name.trim(),
              colorHex: v.colorHex || '#064E3B',
              image: v.image.trim() || undefined,
            }))
          : undefined,
      vesselDesign: existingCandle?.vesselDesign ?? {
        shape: 'low-bowl',
        vesselHex: '#064E3B',
        backdropHex: '#D8C3A5',
        motif: 'botanical-stem',
      },
    };

    onSave({ isNew, candle: finalCandle, available });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171717]/55 overflow-y-auto p-3 sm:p-6 flex items-start justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? 'Add New Product' : `Edit ${existingCandle?.name}`}
    >
      <div className="w-full max-w-4xl bg-[#FFFFFF] border border-[#171717] my-4 overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 sm:px-8 py-4 bg-[#171717] text-[#FFFFFF] flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.16em] text-[#D8C3A5] uppercase">
              {isNew ? 'NEW CATALOG CREATION' : `EDIT PRODUCT #${existingCandle.number}`}
            </p>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#FFFFFF]">
              {isNew ? 'Add New Product' : existingCandle.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product editor"
            className="min-h-[42px] min-w-[42px] border border-[#D8C3A5] text-[#FFFFFF] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-8 text-xs text-[#171717]">
          {formError && (
            <div
              role="alert"
              className="p-3.5 bg-[#D8C3A5] border border-[#171717] text-xs font-semibold text-[#171717]"
            >
              {formError}
            </div>
          )}

          {/* 1. BASIC INFO */}
          <fieldset className="space-y-4 pb-6 border-b border-[#171717]">
            <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              1. Basic Information &amp; Collections
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-3">
                <label htmlFor="prod-number" className="block font-semibold mb-1.5">
                  Product No. / SKU *
                </label>
                <input
                  id="prod-number"
                  type="text"
                  required
                  value={productNumber}
                  onChange={(e) => setProductNumber(e.target.value)}
                  placeholder="21"
                  className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="prod-title" className="block font-semibold mb-1.5">
                  Product Title *
                </label>
                <input
                  id="prod-title"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Spiced Pine & Amber Ceramic Candle"
                  className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <span className="block font-semibold mb-1.5">Stock Status</span>
                <button
                  type="button"
                  onClick={() => setAvailable((prev) => !prev)}
                  className={`w-full min-h-[42px] px-3 border font-semibold cursor-pointer transition-colors ${
                    available
                      ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                      : 'bg-[#171717] border-[#171717] text-[#FFFFFF]'
                  }`}
                >
                  {available ? 'In Stock' : 'Out of Stock'}
                </button>
              </div>
            </div>

            <div>
              <span className="block font-semibold mb-2">
                Collection(s) — Select one or more
              </span>
              <div className="flex flex-wrap gap-2">
                {COLLECTION_OPTIONS.map((opt) => {
                  const active = selectedCollections.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => toggleCollection(opt.value)}
                      className={`min-h-[36px] px-3 border text-[11px] font-semibold cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#064E3B] border-[#064E3B] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#171717] text-[#171717] hover:bg-[#D8C3A5]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="prod-scent" className="block font-semibold mb-1.5">
                Scent Profile Summary
              </label>
              <input
                id="prod-scent"
                type="text"
                value={scentProfile}
                onChange={(e) => setScentProfile(e.target.value)}
                placeholder="Siberian Fir Needle · Ceylon Cinnamon · Smoked Cedarwood"
                className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>
          </fieldset>

          {/* 2. PRICING & DISCOUNT */}
          <fieldset className="space-y-4 pb-6 border-b border-[#171717]">
            <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              2. Pricing &amp; Automatic Discount
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label htmlFor="prod-mrp" className="block font-semibold mb-1.5">
                  Compare-At Price / MRP (₹)
                </label>
                <input
                  id="prod-mrp"
                  type="number"
                  min={0}
                  step={1}
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="999"
                  className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] tabular-nums focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="prod-price" className="block font-semibold mb-1.5">
                  Final Selling Price (₹) *
                </label>
                <input
                  id="prod-price"
                  type="number"
                  min={1}
                  step={1}
                  required
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  placeholder="699"
                  className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] font-semibold tabular-nums focus:border-[#064E3B] focus:outline-none"
                />
              </div>

              <div className="min-h-[42px] px-3.5 bg-[#D8C3A5] border border-[#171717] flex items-center justify-between">
                <span className="font-semibold text-[#171717]">Auto Discount:</span>
                <span className="font-semibold text-[#064E3B] tabular-nums">
                  {computedDiscountPct > 0
                    ? `${computedDiscountPct}% OFF (Saves ${formatINR(computedSavings)})`
                    : 'No Discount'}
                </span>
              </div>
            </div>
          </fieldset>

          {/* 3. MULTI-IMAGE MANAGER (UP TO 5 IMAGES) */}
          <fieldset className="space-y-4 pb-6 border-b border-[#171717]">
            <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              3. Multi-Image Manager ({images.length} / 5 Images)
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadBusy || images.length >= 5}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[44px] px-4 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] font-semibold tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer hover:bg-[#171717] hover:border-[#171717] disabled:opacity-50 transition-colors"
                >
                  <Upload className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                  <span>{uploadBusy ? 'Processing...' : 'Upload Image File(s)'}</span>
                </button>
              </div>

              <div className="sm:col-span-7 flex gap-2">
                <input
                  type="url"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                  placeholder="Or paste Image URL (https://... or /assets/...)"
                  className="flex-1 min-w-0 min-h-[44px] px-3 bg-[#FFFFFF] border border-[#171717] focus:border-[#064E3B] focus:outline-none"
                />
                <button
                  type="button"
                  disabled={images.length >= 5}
                  onClick={handleAddImageUrl}
                  className="min-h-[44px] px-4 bg-[#FFFFFF] border border-[#171717] font-semibold uppercase inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#D8C3A5] disabled:opacity-50 transition-colors shrink-0"
                >
                  <ImagePlus className="w-4 h-4" strokeWidth={1.6} />
                  <span>Add URL</span>
                </button>
              </div>
            </div>

            {images.length > 0 ? (
              <div className="space-y-2.5">
                {images.map((slot, idx) => (
                  <div
                    key={`${slot.url.slice(0, 32)}-${idx}`}
                    className="p-3 bg-[#D8C3A5]/45 border border-[#171717] flex flex-col sm:flex-row sm:items-center gap-3"
                  >
                    <div className="w-16 h-20 bg-[#D8C3A5] border border-[#171717] shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={slot.url}
                        alt={slot.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#064E3B]">
                          Slot {idx + 1} {idx === 0 ? '(Primary Hero)' : ''}
                        </span>
                      </div>
                      <input
                        type="text"
                        value={slot.label}
                        onChange={(e) =>
                          setImages((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, label: e.target.value } : item
                            )
                          )
                        }
                        placeholder="Image label (e.g. Studio Hero)"
                        className="w-full min-h-[36px] px-2.5 bg-[#FFFFFF] border border-[#171717] text-xs"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveImage(idx, -1)}
                        aria-label="Move image up"
                        className="min-h-[36px] min-w-[36px] bg-[#FFFFFF] border border-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:text-[#FFFFFF] disabled:opacity-40"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === images.length - 1}
                        onClick={() => moveImage(idx, 1)}
                        aria-label="Move image down"
                        className="min-h-[36px] min-w-[36px] bg-[#FFFFFF] border border-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#064E3B] hover:text-[#FFFFFF] disabled:opacity-40"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        aria-label="Remove image"
                        className="min-h-[36px] min-w-[36px] bg-[#FFFFFF] border border-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-[#D8C3A5]/45 border border-[#171717] flex items-center gap-4">
                <div className="w-16 h-20 bg-[#D8C3A5] border border-[#171717] shrink-0 flex items-center justify-center">
                  <span className="font-serif text-[10px] font-semibold tracking-[0.14em] text-[#171717]">
                    GLORYA
                  </span>
                </div>
                <p className="text-[#171717] leading-relaxed">
                  No product photos added yet. Upload files from your device or paste up to 5 image
                  URLs — a clean studio placeholder will display until images are attached.
                </p>
              </div>
            )}
          </fieldset>

          {/* 4. COMPLETE PRODUCT CONTENT */}
          <fieldset className="space-y-4 pb-6 border-b border-[#171717]">
            <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
              4. Full Product Description, Fragrance Notes, Specs &amp; Care
            </legend>

            <div>
              <label htmlFor="prod-subtitle" className="block font-semibold mb-1.5">
                Short Subtitle (Card &amp; Spotlight Summary)
              </label>
              <input
                id="prod-subtitle"
                type="text"
                value={shortSubtitle}
                onChange={(e) => setShortSubtitle(e.target.value)}
                placeholder="Hand-poured ivory soy wax in a carved mango wood bowl..."
                className="w-full min-h-[42px] px-3 bg-[#FFFFFF] border border-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="prod-desc" className="block font-semibold mb-1.5">
                Full Product Description (Separate paragraphs with a blank line)
              </label>
              <textarea
                id="prod-desc"
                rows={4}
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
                placeholder="Write the complete, untruncated story of this candle..."
                className="w-full p-3 bg-[#FFFFFF] border border-[#171717] leading-relaxed focus:border-[#064E3B] focus:outline-none"
              />
            </div>

            {/* Fragrance Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="prod-top" className="block font-semibold mb-1.5">
                  Top Notes
                </label>
                <input
                  id="prod-top"
                  type="text"
                  value={topNotes}
                  onChange={(e) => setTopNotes(e.target.value)}
                  placeholder="Siberian Fir, Sweet Orange"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="prod-heart" className="block font-semibold mb-1.5">
                  Heart Notes
                </label>
                <input
                  id="prod-heart"
                  type="text"
                  value={heartNotes}
                  onChange={(e) => setHeartNotes(e.target.value)}
                  placeholder="Ceylon Cinnamon, Clove Bud"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="prod-base" className="block font-semibold mb-1.5">
                  Base Notes
                </label>
                <input
                  id="prod-base"
                  type="text"
                  value={baseNotes}
                  onChange={(e) => setBaseNotes(e.target.value)}
                  placeholder="Smoked Cedarwood, Vanilla"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
            </div>

            {/* Dimensions, Weight & Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              <div>
                <label htmlFor="spec-dim" className="block font-semibold mb-1.5">
                  Dimensions
                </label>
                <input
                  id="spec-dim"
                  type="text"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  placeholder="11.5 cm × 5.0 cm"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="spec-net" className="block font-semibold mb-1.5">
                  Net Wax Weight
                </label>
                <input
                  id="spec-net"
                  type="text"
                  value={netWaxWeight}
                  onChange={(e) => setNetWaxWeight(e.target.value)}
                  placeholder="160 g (5.6 oz)"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="spec-total" className="block font-semibold mb-1.5">
                  Total Weight (Optional)
                </label>
                <input
                  id="spec-total"
                  type="text"
                  value={totalWeight}
                  onChange={(e) => setTotalWeight(e.target.value)}
                  placeholder="380 g with Vessel & Box"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="spec-burn" className="block font-semibold mb-1.5">
                  Estimated Burn Time
                </label>
                <input
                  id="spec-burn"
                  type="text"
                  value={burnTime}
                  onChange={(e) => setBurnTime(e.target.value)}
                  placeholder="25–30 hours"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="spec-wicks" className="block font-semibold mb-1.5">
                  Wicks
                </label>
                <input
                  id="spec-wicks"
                  type="text"
                  value={wicks}
                  onChange={(e) => setWicks(e.target.value)}
                  placeholder="2 lead-free braided cotton wicks"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div>
                <label htmlFor="spec-wax" className="block font-semibold mb-1.5">
                  Wax Composition
                </label>
                <input
                  id="spec-wax"
                  type="text"
                  value={waxComposition}
                  onChange={(e) => setWaxComposition(e.target.value)}
                  placeholder="Natural soy-botanical wax blend"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="spec-vessel" className="block font-semibold mb-1.5">
                  Vessel Material
                </label>
                <input
                  id="spec-vessel"
                  type="text"
                  value={vesselMaterial}
                  onChange={(e) => setVesselMaterial(e.target.value)}
                  placeholder="Hand-carved reusable solid wooden dough bowl"
                  className="w-full min-h-[40px] px-3 bg-[#FFFFFF] border border-[#171717]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prod-care" className="block font-semibold mb-1.5">
                Candle Care &amp; Safety Instructions (One instruction per line)
              </label>
              <textarea
                id="prod-care"
                rows={3}
                value={careInstructions}
                onChange={(e) => setCareInstructions(e.target.value)}
                className="w-full p-3 bg-[#FFFFFF] border border-[#171717] leading-relaxed focus:border-[#064E3B] focus:outline-none"
              />
            </div>
          </fieldset>

          {/* 5. OPTIONAL VARIANT MANAGER */}
          <fieldset className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#064E3B] uppercase">
                5. Variant Manager (Optional Color / Scent Variants)
              </legend>
              <button
                type="button"
                onClick={addVariant}
                className="min-h-[36px] px-3 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#064E3B] hover:border-[#064E3B] hover:text-[#FFFFFF] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Variant</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={quickVariantInput}
                onChange={(e) => setQuickVariantInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleQuickAddVariants();
                  }
                }}
                placeholder="Quick add comma-separated variants (e.g. Vanilla, Lavender, Rose)"
                className="flex-1 min-h-[38px] px-3 bg-[#FFFFFF] border border-[#171717] focus:border-[#064E3B] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleQuickAddVariants}
                className="min-h-[38px] px-4 bg-[#FFFFFF] border border-[#171717] text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer hover:bg-[#D8C3A5] transition-colors shrink-0"
              >
                Add List
              </button>
            </div>

            {variants.length > 0 && (
              <div className="space-y-2.5">
                {variants.map((variant, idx) => (
                  <div
                    key={`variant-${idx}`}
                    className="p-3 bg-[#D8C3A5]/40 border border-[#171717] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                  >
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        value={variant.name}
                        onChange={(e) => updateVariant(idx, { name: e.target.value })}
                        placeholder="Variant name (e.g. Lavender)"
                        className="w-full min-h-[38px] px-2.5 bg-[#FFFFFF] border border-[#171717]"
                      />
                    </div>
                    <div className="sm:col-span-3 flex items-center gap-2">
                      <input
                        type="color"
                        value={variant.colorHex}
                        onChange={(e) => updateVariant(idx, { colorHex: e.target.value })}
                        aria-label={`Color swatch for variant ${idx + 1}`}
                        className="w-9 h-9 border border-[#171717] bg-[#FFFFFF] cursor-pointer shrink-0"
                      />
                      <input
                        type="text"
                        value={variant.colorHex}
                        onChange={(e) => updateVariant(idx, { colorHex: e.target.value })}
                        placeholder="#064E3B"
                        className="flex-1 min-w-0 min-h-[38px] px-2 bg-[#FFFFFF] border border-[#171717] tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <input
                        type="text"
                        value={variant.image}
                        onChange={(e) => updateVariant(idx, { image: e.target.value })}
                        placeholder="Variant image URL (optional)"
                        className="w-full min-h-[38px] px-2.5 bg-[#FFFFFF] border border-[#171717]"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeVariant(idx)}
                        aria-label="Remove variant"
                        className="min-h-[38px] min-w-[38px] bg-[#FFFFFF] border border-[#171717] flex items-center justify-center cursor-pointer hover:bg-[#171717] hover:text-[#FFFFFF]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </fieldset>

          {/* Sticky Footer Actions */}
          <div className="pt-5 border-t border-[#171717] flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] px-6 bg-[#FFFFFF] border border-[#171717] text-[#171717] text-xs font-semibold tracking-[0.1em] uppercase cursor-pointer hover:bg-[#D8C3A5] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[46px] px-8 bg-[#064E3B] border border-[#064E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer hover:bg-[#171717] hover:border-[#171717] transition-colors"
            >
              {isNew ? 'Publish Product to Storefront' : 'Save Live Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
