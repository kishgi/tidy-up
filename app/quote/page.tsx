"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import MobileBottomCTA from "../_components/MobileBottomCTA";
import {
  Check,
  Upload,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Info,
  MessageCircle,
  MapPin,
  Building,
  Sparkles,
  Calendar,
  Camera,
  User,
  CheckCircle2,
} from "lucide-react";

const propertyTypes = [
  "House",
  "Apartment",
  "Office",
  "Shop",
  "Restaurant / Café",
  "Hotel / Guesthouse",
  "Airbnb / Short-term rental",
  "Other",
];

const availableServices = [
  "Regular Home Cleaning",
  "Deep Home Cleaning",
  "Full Home Cleaning",
  "Move-In Cleaning",
  "Move-Out Cleaning",
  "Apartment Cleaning",
  "Sofa Cleaning",
  "Mattress Cleaning",
  "Carpet & Rug Cleaning",
  "Curtain Cleaning",
  "Window Cleaning",
  "Floor Cleaning",
  "Kitchen Deep Cleaning",
  "Bathroom Deep Cleaning",
  "AC Cleaning",
  "Office Cleaning",
  "Shop & Retail Cleaning",
  "Restaurant & Café Cleaning",
  "Airbnb Cleaning",
  "Hotel & Guesthouse Cleaning",
  "Post-Construction Cleaning",
  "Event Cleaning",
  "Empty Property Cleaning",
  "Large-Scale Deep Cleaning",
  "Other",
];

interface QuoteFormData {
  // Step 1: Location
  district: string;
  city: string;
  address: string;
  // Step 2: Property Type
  propertyType: string;
  // Step 3: Services Needed
  services: string[];
  // Step 4: Space details
  rooms: string;
  bathrooms: string;
  size: string;
  additionalDetails: string;
  // Step 5: Schedule
  preferredDate: string;
  preferredTime: string;
  // Step 6: Photos
  photos: File[];
  // Step 7: Contact details
  name: string;
  phone: string;
  email: string;
}

const initialForm: QuoteFormData = {
  district: "",
  city: "",
  address: "",
  propertyType: "",
  services: [],
  rooms: "",
  bathrooms: "",
  size: "",
  additionalDetails: "",
  preferredDate: "",
  preferredTime: "",
  photos: [],
  name: "",
  phone: "",
  email: "",
};

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";

function QuoteFormWizard() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get("service");

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [form, setForm] = useState<QuoteFormData>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedService) {
      const matched = availableServices.find(
        (s) => s.toLowerCase() === preselectedService.toLowerCase()
      );
      if (matched) {
        setForm((prev) => ({ ...prev, services: [matched] }));
      } else {
        setForm((prev) => ({ ...prev, services: [preselectedService] }));
      }
    }
  }, [preselectedService]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleServiceToggle(serviceName: string) {
    setForm((prev) => {
      const exists = prev.services.includes(serviceName);
      const nextServices = exists
        ? prev.services.filter((s) => s !== serviceName)
        : [...prev.services, serviceName];
      return { ...prev, services: nextServices };
    });
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: "" }));
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    setForm((prev) => ({
      ...prev,
      photos: [...prev.photos, ...files],
    }));
  }

  function removePhoto(index: number) {
    setForm((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }));
  }

  // Validate step by step
  function validateCurrentStep(): boolean {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!form.district.trim()) newErrors.district = "Please select your district.";
      if (!form.city.trim()) newErrors.city = "Please enter your city or town.";
    } else if (currentStep === 2) {
      if (!form.propertyType) newErrors.propertyType = "Please select a property type.";
    } else if (currentStep === 3) {
      if (form.services.length === 0) newErrors.services = "Please select at least one service.";
    } else if (currentStep === 7) {
      if (!form.name.trim()) newErrors.name = "Please enter your full name.";
      // Sri Lankan phone number check (e.g. 07X XXX XXXX or +94 7X XXX XXXX)
      const phoneClean = form.phone.replace(/[\s\-\+\(\)]/g, "");
      if (!form.phone.trim()) {
        newErrors.phone = "Please enter your phone or WhatsApp number.";
      } else if (!/^(07\d{8}|947\d{8})$/.test(phoneClean)) {
        newErrors.phone = "Please enter a valid Sri Lankan phone number (e.g. 077 123 4567).";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNextStep() {
    if (validateCurrentStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, 8));
      window.scrollTo({ top: 100, behavior: "smooth" });
    }
  }

  function handlePrevStep() {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    window.scrollTo({ top: 100, behavior: "smooth" });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validateCurrentStep()) {
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function buildWhatsAppMessage(): string {
    const lines = [
      "Hi Tidy Up, I'd like to request a cleaning quote.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : "",
      `Location: ${form.city}, ${form.district} (${form.address || "No exact address"})`,
      `Property: ${form.propertyType}, ${form.rooms || "N/A"} rooms, ${form.bathrooms || "N/A"} baths`,
      form.size ? `Size: ${form.size}` : "",
      `Services requested: ${form.services.join(", ")}`,
      form.preferredDate ? `Preferred date: ${form.preferredDate} ${form.preferredTime}` : "",
      form.photos.length > 0 ? `Photos attached: ${form.photos.length} files` : "",
      form.additionalDetails ? `Details: ${form.additionalDetails}` : "",
    ].filter(Boolean);

    return encodeURIComponent(lines.join("\n"));
  }

  if (submitted) {
    return (
      <div className="container py-16 md:py-24">
        <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl border border-[rgba(23,63,53,0.1)] shadow-xl text-center">
          <div className="w-16 h-16 rounded-full bg-[#173F35] text-white flex items-center justify-center mx-auto mb-6 shadow-md">
            <Check className="w-8 h-8 stroke-[2.5]" />
          </div>

          <span className="badge mb-3">Request Received ✓</span>
          <h1 className="heading-xl text-[#173F35] mb-4">
            Thanks for choosing Tidy Up!
          </h1>
          <p className="body-lg text-[#202522]/85 mb-8">
            We've received your cleaning request for {form.city}, {form.district}. Here's what happens next:
          </p>

          {/* 5 Step Next Steps Roadmap */}
          <div className="text-left bg-[#F8F7F2] p-6 rounded-2xl border border-[rgba(23,63,53,0.08)] mb-8 space-y-3">
            <h3 className="font-bold text-sm text-[#173F35] uppercase tracking-wider mb-4 border-b border-[rgba(23,63,53,0.1)] pb-2">
              What Happens Next
            </h3>
            {[
              { step: "1", text: "We review your property requirements & service scope." },
              { step: "2", text: "We contact you if any additional information or photo review is needed." },
              { step: "3", text: "We arrange an on-site inspection when required for larger jobs." },
              { step: "4", text: "We confirm the transparent, room-by-room quotation." },
              { step: "5", text: "We schedule your cleaning team." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3 text-xs text-[#202522]/85">
                <span className="w-5 h-5 rounded-full bg-[#173F35] text-white flex items-center justify-center font-bold text-[0.7rem] flex-shrink-0 mt-0.5">
                  {s.step}
                </span>
                <span>{s.text}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Tidy Up</span>
            </a>
            <Link href="/" className="btn btn-secondary btn-lg w-full sm:w-auto text-center">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-12 md:py-16">
      {/* Top Breadcrumb */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#173F35] hover:text-[#7FA69A] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to homepage</span>
      </Link>

      {/* Title */}
      <div className="max-w-2xl mb-8">
        <p className="label-sm mb-2">Request a Quote</p>
        <h1 className="heading-xl text-[#173F35] mb-3">
          Tell us what you need cleaned.
        </h1>
        <p className="body-md text-[#202522]/80">
          Every space is different. Tell us about your property and we'll review the details and arrange the next step.
        </p>
      </div>

      {/* Progress Bar Container */}
      <div className="max-w-3xl mb-8 bg-white p-4 rounded-xl border border-[rgba(23,63,53,0.08)] shadow-2xs">
        <div className="flex items-center justify-between text-xs font-bold text-[#173F35] uppercase tracking-wider mb-2">
          <span>Your Quote Request</span>
          <span>Step {currentStep} of 8</span>
        </div>
        <div className="w-full h-2 bg-[#F8F7F2] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#173F35] transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / 8) * 100}%` }}
          />
        </div>
      </div>

      {/* Multi-Step Wizard Container */}
      <div className="max-w-3xl bg-white p-6 sm:p-10 rounded-2xl border border-[rgba(23,63,53,0.1)] shadow-md">
        <form onSubmit={handleSubmit} noValidate>

          {/* STEP 1: Location */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <MapPin className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 1: Where is the property?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="form-group">
                  <label htmlFor="district" className="form-label">
                    District (Sri Lanka) <span className="text-[#C0392B]">*</span>
                  </label>
                  <select
                    id="district"
                    name="district"
                    className="form-select"
                    value={form.district}
                    onChange={handleChange}
                  >
                    <option value="">Select District</option>
                    {[
                      "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale", "Nuwara Eliya",
                      "Galle", "Matara", "Hambantota", "Jaffna", "Kilinochchi", "Mannar",
                      "Vavuniya", "Mullaitivu", "Batticaloa", "Ampara", "Trincomalee",
                      "Kurunegala", "Puttalam", "Anuradhapura", "Polonnaruwa", "Badulla",
                      "Moneragala", "Ratnapura", "Kegalle"
                    ].map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  {errors.district && <span className="form-error">{errors.district}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="city" className="form-label">
                    City / Town <span className="text-[#C0392B]">*</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="e.g. Nugegoda, Kandy Town, Galle Fort..."
                    className="form-input"
                    value={form.city}
                    onChange={handleChange}
                  />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>

                <div className="form-group sm:col-span-2">
                  <label htmlFor="address" className="form-label">
                    Street Address / House Name (Optional)
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="e.g. No. 12, Temple Road"
                    className="form-input"
                    value={form.address}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Property Type */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <Building className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 2: What type of space is it?
                </h2>
              </div>

              {errors.propertyType && <p className="form-error">{errors.propertyType}</p>}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {propertyTypes.map((type) => {
                  const isSelected = form.propertyType === type;
                  return (
                    <button
                      type="button"
                      key={type}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, propertyType: type }));
                        setErrors((prev) => ({ ...prev, propertyType: "" }));
                      }}
                      className={`p-4 rounded-xl border text-center text-sm font-semibold transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                        isSelected
                          ? "bg-[#173F35] text-white border-[#173F35] shadow-xs"
                          : "bg-[#F8F7F2] text-[#202522] border-[rgba(23,63,53,0.12)] hover:border-[#173F35]/40"
                      }`}
                    >
                      <span>{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Services Selection */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <Sparkles className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 3: What do you need cleaned?
                </h2>
              </div>

              <p className="text-xs text-[#202522]/70">
                Select all services that apply to your cleaning request.
              </p>

              {errors.services && <p className="form-error">{errors.services}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {availableServices.map((serviceName) => {
                  const isSelected = form.services.includes(serviceName);
                  return (
                    <button
                      type="button"
                      key={serviceName}
                      onClick={() => handleServiceToggle(serviceName)}
                      className={`p-3 rounded-xl border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? "bg-[#173F35] text-white border-[#173F35]"
                          : "bg-[#F8F7F2] text-[#202522] border-[rgba(23,63,53,0.12)] hover:border-[#173F35]/40"
                      }`}
                    >
                      <span>{serviceName}</span>
                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                          isSelected ? "bg-white text-[#173F35] border-white" : "border-[rgba(23,63,53,0.3)]"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Space Details */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <Building className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 4: Tell us about the space
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="form-group">
                  <label htmlFor="rooms" className="form-label">
                    Bedrooms / Main Rooms
                  </label>
                  <select
                    id="rooms"
                    name="rooms"
                    className="form-select"
                    value={form.rooms}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {["1", "2", "3", "4", "5", "6+"].map((n) => (
                      <option key={n} value={n}>{n} Rooms</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="bathrooms" className="form-label">
                    Bathrooms
                  </label>
                  <select
                    id="bathrooms"
                    name="bathrooms"
                    className="form-select"
                    value={form.bathrooms}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    {["1", "2", "3", "4", "5+"].map((n) => (
                      <option key={n} value={n}>{n} Bathrooms</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="size" className="form-label">
                    Approximate Size
                  </label>
                  <input
                    id="size"
                    name="size"
                    type="text"
                    placeholder="e.g. 1,500 sq ft"
                    className="form-input"
                    value={form.size}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group sm:col-span-3">
                  <label htmlFor="additionalDetails" className="form-label">
                    Additional Details or Special Instructions
                  </label>
                  <textarea
                    id="additionalDetails"
                    name="additionalDetails"
                    className="form-textarea"
                    rows={4}
                    placeholder="Tell us about specific focus areas, condition of the property, or access instructions..."
                    value={form.additionalDetails}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Schedule */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <Calendar className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 5: When do you need us?
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="form-group">
                  <label htmlFor="preferredDate" className="form-label">
                    Preferred Date (Optional)
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="form-input"
                    value={form.preferredDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="preferredTime" className="form-label">
                    Preferred Time Window
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    className="form-select"
                    value={form.preferredTime}
                    onChange={handleChange}
                  >
                    <option value="">Select Time</option>
                    <option value="Morning (8 AM - 12 PM)">Morning (8 AM - 12 PM)</option>
                    <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Photos */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <Camera className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 6: Show us the space (Optional)
                </h2>
              </div>

              <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.08)] flex items-start gap-3">
                <Info className="w-5 h-5 text-[#173F35] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[#202522]/80 leading-relaxed">
                  Photos of the kitchen, bathrooms, living areas or bedrooms help us understand the condition and prepare an accurate quotation.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn btn-secondary btn-md inline-flex items-center gap-2 self-start cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Add Photos</span>
                </button>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  multiple
                  accept="image/*"
                  className="hidden"
                />

                {form.photos.length > 0 && (
                  <div>
                    <span className="badge mb-3">{form.photos.length} photos selected</span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {form.photos.map((file, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.12)] flex items-center justify-between text-xs text-[#202522]"
                        >
                          <span className="truncate max-w-[120px] font-medium">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            className="text-[#C0392B] hover:text-[#962d22] p-1 cursor-pointer"
                            title="Remove image"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 7: Contact Details */}
          {currentStep === 7 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <User className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 7: Your Contact Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="form-group sm:col-span-2">
                  <label htmlFor="name" className="form-label">
                    Full Name <span className="text-[#C0392B]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Kasun Kalhara"
                    className="form-input"
                    value={form.name}
                    onChange={handleChange}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone / WhatsApp Number <span className="text-[#C0392B]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="e.g. 077 123 4567"
                    className="form-input"
                    value={form.phone}
                    onChange={handleChange}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address (Optional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. name@example.lk"
                    className="form-input"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: Review & Confirm */}
          {currentStep === 8 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-3 border-b border-[rgba(23,63,53,0.08)]">
                <CheckCircle2 className="w-5 h-5 text-[#173F35]" />
                <h2 className="heading-md text-[#173F35] font-bold">
                  Step 8: Review Your Request
                </h2>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8F7F2] border border-[rgba(23,63,53,0.08)] space-y-4 text-sm text-[#202522]">
                <div className="flex justify-between border-b border-[rgba(23,63,53,0.08)] pb-2">
                  <span className="font-semibold text-[#173F35]">Contact:</span>
                  <span>{form.name} ({form.phone})</span>
                </div>

                <div className="flex justify-between border-b border-[rgba(23,63,53,0.08)] pb-2">
                  <span className="font-semibold text-[#173F35]">Location:</span>
                  <span>{form.city}, {form.district}</span>
                </div>

                <div className="flex justify-between border-b border-[rgba(23,63,53,0.08)] pb-2">
                  <span className="font-semibold text-[#173F35]">Property:</span>
                  <span>{form.propertyType} {form.rooms ? `(${form.rooms} rooms)` : ""}</span>
                </div>

                <div className="flex justify-between border-b border-[rgba(23,63,53,0.08)] pb-2">
                  <span className="font-semibold text-[#173F35]">Services:</span>
                  <span className="font-bold text-[#173F35]">{form.services.join(", ")}</span>
                </div>

                {form.preferredDate && (
                  <div className="flex justify-between border-b border-[rgba(23,63,53,0.08)] pb-2">
                    <span className="font-semibold text-[#173F35]">Schedule:</span>
                    <span>{form.preferredDate} {form.preferredTime}</span>
                  </div>
                )}

                {form.photos.length > 0 && (
                  <div className="flex justify-between">
                    <span className="font-semibold text-[#173F35]">Photos Attached:</span>
                    <span>{form.photos.length} photos</span>
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-white border border-[rgba(23,63,53,0.1)] text-xs text-[#202522]/80 leading-relaxed">
                <strong>Pricing &amp; Inspection Note:</strong> Final pricing depends on property size, condition, and scope. For larger jobs, we may arrange an inspection before confirming the final quote. No payment is charged now.
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 pt-6 border-t border-[rgba(23,63,53,0.1)] flex items-center justify-between gap-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="btn btn-secondary btn-md flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : (
              <div />
            )}

            {currentStep < 8 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="btn btn-primary btn-md flex items-center gap-1 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-primary btn-lg flex items-center gap-2 font-bold cursor-pointer"
              >
                <span>Submit Quote Request</span>
                <Check className="w-5 h-5 stroke-[2.5]" />
              </button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8F7F2] pt-16 pb-mobile-cta">
        <Suspense fallback={<div className="container py-20 text-center">Loading request form...</div>}>
          <QuoteFormWizard />
        </Suspense>
      </main>
      <Footer />
      <MobileBottomCTA />
    </>
  );
}
