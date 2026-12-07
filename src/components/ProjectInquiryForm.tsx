import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, ImagePlus, MessageSquare, Send, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { SERVICES } from '../data/services';

interface ProjectInquiryFormProps {
  defaultService?: string;
  compact?: boolean;
}

interface AttachedImage {
  name: string;
  sizeKb: number;
  previewUrl: string;
}

const CITY_OPTIONS = [
  'Rawalpindi',
  'Islamabad',
  'Murree',
  'Bahria Town (Rawalpindi / Islamabad)',
  'DHA (Islamabad / Rawalpindi)',
  'Chaklala / Gulberg / Nearby Area',
];

export function ProjectInquiryForm({ defaultService = 'Kitchen Cabinets' }: ProjectInquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Rawalpindi');
  const [service, setService] = useState(defaultService);
  const [measurements, setMeasurements] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<AttachedImage[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const mapped = files.slice(0, 6).map((file) => ({
      name: file.name,
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      previewUrl: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...mapped].slice(0, 6));
    e.target.value = '';
  }

  function removeImage(index: number) {
    setImages((prev) => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, idx) => idx !== index);
    });
  }

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone || !/^\+?\d{10,15}$/.test(cleanedPhone)) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (e.g., 0320 9839180).';
    }

    if (!city.trim()) {
      nextErrors.city = 'Please select your city or area.';
    }

    if (!service.trim()) {
      nextErrors.service = 'Please choose a woodworking or interior service.';
    }

    if (!description.trim() || description.trim().length < 10) {
      nextErrors.description = 'Please describe your project requirements (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function buildOrderMessage(): string {
    const lines = [
      `*New Project Inquiry — ${BUSINESS.name}*`,
      ``,
      `*Customer Name:* ${name.trim()}`,
      `*Phone / WhatsApp:* ${phone.trim()}`,
      `*City / Area:* ${city.trim()}`,
      `*Required Service:* ${service.trim()}`,
      `*Measurements:* ${measurements.trim() || 'Not measured yet (site visit requested)'}`,
      `*Estimated Budget:* ${budget.trim() || 'Open / Please advise'}`,
      ``,
      `*Project Description:*`,
      description.trim(),
    ];

    if (images.length > 0) {
      lines.push('');
      lines.push(
        `*Reference Photos Selected (${images.length}):* ${images
          .map((img) => img.name)
          .join(', ')} — (Sending photo attachments in this chat next)`
      );
    }

    return lines.join('\n');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const message = buildOrderMessage();
    setSubmittedMessage(message);

    const whatsappUrl = buildWhatsAppUrl(message);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  async function handleCopy() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div id="quote-form" className="bg-[#F3EDE3] border border-[#E5DDD1] rounded-lg p-6 sm:p-8 lg:p-10">
      <div className="mb-6">
        <p className="text-xs font-semibold tracking-wide text-[#9B7132] mb-1">
          Direct WhatsApp Order & Consultation
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E140F]">
          Request Your Free Site Measurement & Estimate
        </h3>
        <p className="text-sm text-[#5C4438] mt-2 leading-relaxed">
          Complete the details below. Submitting prepares your complete order brief and opens{' '}
          <span className="font-medium text-[#1E140F]">WhatsApp (+92 320 9839180)</span> directly—no
          middleman and no hidden database storage.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="pw-name" className="block text-sm font-medium text-[#1E140F] mb-1.5">
              Customer Name <span className="text-[#9B2C2C]">*</span>
            </label>
            <input
              id="pw-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Tariq Mahmood"
              aria-invalid={Boolean(errors.name)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] placeholder:text-[#8E7A6C] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            />
            {errors.name && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="pw-phone" className="block text-sm font-medium text-[#1E140F] mb-1.5">
              Phone / WhatsApp Number <span className="text-[#9B2C2C]">*</span>
            </label>
            <input
              id="pw-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 0320 9839180"
              aria-invalid={Boolean(errors.phone)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] placeholder:text-[#8E7A6C] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="pw-city" className="block text-sm font-medium text-[#1E140F] mb-1.5">
              City / Area <span className="text-[#9B2C2C]">*</span>
            </label>
            <select
              id="pw-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            >
              {CITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.city && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.city}</p>}
          </div>

          <div>
            <label htmlFor="pw-service" className="block text-sm font-medium text-[#1E140F] mb-1.5">
              Required Service <span className="text-[#9B2C2C]">*</span>
            </label>
            <select
              id="pw-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            >
              {SERVICES.map((item) => (
                <option key={item.slug} value={item.name}>
                  {item.name}
                </option>
              ))}
              <option value="Multiple Services / Custom Inquiry">
                Multiple Services / Custom Inquiry
              </option>
            </select>
            {errors.service && <p className="mt-1 text-xs text-[#9B2C2C]">{errors.service}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="pw-measurements"
              className="block text-sm font-medium text-[#1E140F] mb-1.5"
            >
              Approximate Measurements
            </label>
            <input
              id="pw-measurements"
              type="text"
              value={measurements}
              onChange={(e) => setMeasurements(e.target.value)}
              placeholder="e.g., 12ft × 10ft kitchen or 2 doors"
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] placeholder:text-[#8E7A6C] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            />
          </div>

          <div>
            <label htmlFor="pw-budget" className="block text-sm font-medium text-[#1E140F] mb-1.5">
              Estimated Budget (Optional)
            </label>
            <input
              id="pw-budget"
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g., PKR 350,000 – 500,000"
              className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] placeholder:text-[#8E7A6C] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="pw-description"
            className="block text-sm font-medium text-[#1E140F] mb-1.5"
          >
            Project Description & Wood/Finish Preference <span className="text-[#9B2C2C]">*</span>
          </label>
          <textarea
            id="pw-description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Share your room layout, preferred wood finish (e.g. walnut veneer, UV matte, solid Sheesham), and target timeline..."
            aria-invalid={Boolean(errors.description)}
            className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#D8CBB8] rounded-md text-sm text-[#1E140F] placeholder:text-[#8E7A6C] focus:outline-none focus:ring-2 focus:ring-[#B88A44]"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-[#9B2C2C]">{errors.description}</p>
          )}
        </div>

        {/* Image Attachment Picker with Clear WhatsApp Guidance */}
        <div>
          <label htmlFor="pw-images" className="block text-sm font-medium text-[#1E140F] mb-1.5">
            Project Photos / Inspiration Images (Optional, up to 6)
          </label>
          <div className="bg-[#FAF7F2] border border-dashed border-[#C7B7A2] rounded-md p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <ImagePlus className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs text-[#5C4438] leading-relaxed">
                  <span className="font-medium text-[#1E140F] block">
                    Select room photos or reference designs from your device
                  </span>
                  WhatsApp web links only pre-fill text—once WhatsApp opens, tap the paperclip or
                  photo icon inside the chat to send your selected image files directly.
                </div>
              </div>
              <label
                htmlFor="pw-images"
                className="inline-flex items-center justify-center px-3.5 py-2 text-xs font-medium bg-[#EAE2D6] text-[#2A1C15] rounded-md hover:bg-[#DFD3C2] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                Choose Photos
              </label>
              <input
                id="pw-images"
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={`${img.name}-${idx}`}
                    className="relative bg-[#F3EDE3] border border-[#E5DDD1] rounded-md overflow-hidden"
                  >
                    <img
                      src={img.previewUrl}
                      alt={`Selected reference ${img.name}`}
                      className="w-full h-24 object-cover"
                    />
                    <div className="px-2 py-1.5 flex items-center justify-between gap-1 text-[11px] text-[#4A382E]">
                      <span className="truncate">{img.name}</span>
                      <span className="tabular-nums shrink-0">{img.sizeKb}KB</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      aria-label={`Remove ${img.name}`}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#1B120D]/80 text-[#FAF7F2] flex items-center justify-center hover:bg-[#1B120D]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#2A1C15] text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-[#3D291F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A44]"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Inquiry via WhatsApp</span>
          </button>

          <a
            href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent(
              `Prime Woodworks Quote Request — ${service}`
            )}`}
            className="text-xs sm:text-sm text-[#5C4438] hover:text-[#1E140F] underline underline-offset-4"
          >
            Or email {BUSINESS.email}
          </a>
        </div>
      </form>

      {submittedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 bg-[#FAF7F2] border border-[#B88A44] rounded-md p-5 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <MessageSquare className="w-5 h-5 text-[#9B7132] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-[#1E140F]">
                WhatsApp Order Summary Prepared
              </h4>
              <p className="text-xs text-[#5C4438] mt-1 leading-relaxed">
                Your browser has been directed to WhatsApp ({BUSINESS.whatsappDisplay}). If a popup
                blocker prevented opening, click the direct button below.
                {images.length > 0 &&
                  ` Remember to tap the paperclip/camera icon inside WhatsApp to attach your ${images.length} selected photo(s).`}
              </p>
            </div>
          </div>

          <pre className="text-xs bg-[#F3EDE3] border border-[#E5DDD1] rounded p-3 whitespace-pre-wrap font-sans text-[#2A1C15]">
            {submittedMessage}
          </pre>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(submittedMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#2A1C15] text-[#FAF7F2] text-xs font-medium rounded-md hover:bg-[#3D291F] transition-colors"
            >
              Open WhatsApp Chat
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D8CBB8] text-[#2A1C15] text-xs font-medium rounded-md hover:bg-[#F3EDE3] transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#2E6F40]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Summary' : 'Copy Order Message'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
