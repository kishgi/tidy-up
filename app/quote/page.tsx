"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";

const districts = [
  "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale", "Nuwara Eliya",
  "Galle", "Matara", "Hambantota", "Jaffna", "Kilinochchi", "Mannar",
  "Vavuniya", "Mullaitivu", "Batticaloa", "Ampara", "Trincomalee",
  "Kurunegala", "Puttalam", "Anuradhapura", "Polonnaruwa", "Badulla",
  "Monaragala", "Ratnapura", "Kegalle",
];

const spaceTypes = [
  "House",
  "Apartment",
  "Office",
  "Shop / Retail",
  "Restaurant",
  "Hotel / Guesthouse",
  "Airbnb Rental",
  "Gym / Fitness Studio",
  "Other",
];

const catalogServices = [
  "Regular Home Cleaning", "Deep Home Cleaning", "Full Home Cleaning",
  "Move-In Cleaning", "Move-Out Cleaning", "Apartment Cleaning",
  "Sofa Cleaning", "Mattress Cleaning", "Carpet & Rug Cleaning",
  "Curtain Cleaning", "Window Cleaning", "Floor Cleaning",
  "Kitchen Deep Cleaning", "Bathroom Deep Cleaning", "AC Cleaning",
  "Office Cleaning", "Shop & Retail Cleaning", "Restaurant & Café Cleaning",
  "Gym Deep Cleaning", "Airbnb Rental Cleaning", "Post-Construction Cleaning", "Event Cleaning",
];

const TOTAL_STEPS = 7;

function QuoteContent() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service");

  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [district, setDistrict] = useState("Colombo");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [spaceType, setSpaceType] = useState("House");
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialService ? [initialService] : ["Full Home Cleaning"]
  );
  const [bedrooms, setBedrooms] = useState("2 Bedrooms");
  const [bathrooms, setBathrooms] = useState("2 Bathrooms");
  const [approxSize, setApproxSize] = useState("");
  const [notes, setNotes] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Morning (8am – 12pm)");
  const [photos, setPhotos] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialService && !selectedServices.includes(initialService)) {
      setSelectedServices([initialService]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialService]);

  const toggleService = (srv: string) => {
    if (selectedServices.includes(srv)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== srv));
      }
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const errs: Record<string, string> = {};
    if (currentStep === 1 && !city.trim()) errs.city = "Please enter your city or town.";
    if (currentStep === 3 && selectedServices.length === 0) errs.services = "Please select at least one service.";
    if (currentStep === 7) {
      if (!fullName.trim()) errs.fullName = "Please enter your full name.";
      if (!phone.trim() || phone.trim().length < 8) errs.phone = "Please enter a valid phone number.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => { if (validateStep(step)) setStep((p) => Math.min(p + 1, TOTAL_STEPS)); };
  const handlePrev = () => setStep((p) => Math.max(p - 1, 1));
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(7)) return;

    setIsLoading(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          district,
          city,
          address,
          spaceType,
          bedrooms,
          bathrooms,
          approxSize,
          selectedServices,
          preferredDate,
          preferredTime,
          notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || "Something went wrong. Please try again or WhatsApp us directly.");
      } else {
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch {
      setSubmitError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "94771234567";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Tidy Up, I submitted a quote request for ${selectedServices.join(", ")} in ${city}, ${district}. My name is ${fullName}.`
  )}`;

  /* ─── CONFIRMATION SCREEN ──────────────────────────────── */
  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto pt-4"
      >
        {/* Check mark */}
        <div className="w-10 h-10 bg-[#173F35] flex items-center justify-center mb-8">
          <Check className="w-5 h-5 text-white stroke-[3]" />
        </div>

        <h1 className="type-h1 text-[#173F35] mb-4">Request received.</h1>
        <p className="type-body mb-10">
          Thanks for choosing Tidy Up. We&rsquo;ve received your quote request for{" "}
          <strong className="text-[#202522]">{selectedServices.join(", ")}</strong> in {city}, {district}.
        </p>

        {/* What happens next */}
        <div className="border-t border-[rgba(32,37,34,0.12)]">
          <p className="type-label py-4 border-b border-[rgba(32,37,34,0.12)]">WHAT HAPPENS NEXT</p>
          {[
            "We review your property requirements.",
            "We'll contact you via WhatsApp or phone if more details are needed.",
            "We'll arrange an inspection when required for complex or large spaces.",
            "We confirm your itemised quotation.",
            "We schedule your cleaning team at the agreed date.",
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 py-4 border-b border-[rgba(32,37,34,0.08)]">
              <span className="font-mono text-xs font-bold text-[#202522]/30 mt-0.5 w-5 flex-shrink-0">
                0{i + 1}
              </span>
              <span className="text-sm text-[#202522]/70">{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            WHATSAPP TIDY UP →
          </a>
          <Link href="/" className="btn btn-secondary">
            BACK TO HOME
          </Link>
        </div>
      </motion.div>
    );
  }

  /* ─── WIZARD ──────────────────────────────────────────── */
  return (
    <div className="max-w-2xl mx-auto pt-4">

      {/* Header */}
      <div className="mb-10">
        <p className="type-label mb-2">GET A QUOTE</p>
        <h1 className="type-h2 text-[#173F35]">Your quote request</h1>
      </div>

      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-2">
          <span className="type-label">STEP {step} OF {TOTAL_STEPS}</span>
          <span className="type-label">{Math.round((step / TOTAL_STEPS) * 100)}%</span>
        </div>
        <div className="w-full h-px bg-[rgba(32,37,34,0.12)] relative">
          <motion.div
            className="absolute top-0 left-0 h-px bg-[#173F35]"
            initial={{ width: 0 }}
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">

          {/* STEP 1 — LOCATION */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)]">
                <h2 className="type-h3 text-[#202522]">Where is the space?</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">District</label>
                  <select value={district} onChange={(e) => setDistrict(e.target.value)} className="form-select">
                    {districts.map((d) => <option key={d} value={d}>{d} District</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">City / Town *</label>
                  <input
                    type="text"
                    placeholder="e.g. Nugegoda, Kandy Town"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="form-input"
                  />
                  {errors.city && <p className="form-error">{errors.city}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Street Address <span className="font-normal text-[#202522]/40">(optional)</span></label>
                <input
                  type="text"
                  placeholder="e.g. No. 45, Main Street"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-input"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2 — SPACE TYPE */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)]">
                <h2 className="type-h3 text-[#202522]">What kind of space?</h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {spaceTypes.map((st) => {
                  const isSelected = spaceType === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setSpaceType(st)}
                      className={`py-3 px-3 text-xs font-bold uppercase tracking-wide border transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#173F35] text-white border-[#173F35]"
                          : "bg-white text-[#202522] border-[rgba(32,37,34,0.15)] hover:border-[#173F35]"
                      }`}
                      style={{ borderRadius: "4px" }}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3 — SERVICES */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)] flex items-center justify-between">
                <h2 className="type-h3 text-[#202522]">What do you need?</h2>
                <span className="type-label">Select all that apply</span>
              </div>

              {errors.services && <p className="form-error">{errors.services}</p>}

              <div className="border-t border-[rgba(32,37,34,0.08)]">
                {catalogServices.map((srv) => {
                  const isSelected = selectedServices.includes(srv);
                  return (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => toggleService(srv)}
                      className={`w-full flex items-center justify-between py-3.5 border-b border-[rgba(32,37,34,0.08)] text-sm font-medium cursor-pointer bg-transparent transition-colors text-left ${
                        isSelected
                          ? "text-[#173F35]"
                          : "text-[#202522] hover:text-[#173F35]"
                      }`}
                    >
                      <span>{srv}</span>
                      <span
                        className={`w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-[#173F35] border-[#173F35]"
                            : "border-[rgba(32,37,34,0.25)]"
                        }`}
                        style={{ borderRadius: "2px" }}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 text-white stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4 — SPACE DETAILS */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)]">
                <h2 className="type-h3 text-[#202522]">Tell us about the space.</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="form-group">
                  <label className="form-label">Bedrooms</label>
                  <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className="form-select">
                    <option>1 Bedroom</option>
                    <option>2 Bedrooms</option>
                    <option>3 Bedrooms</option>
                    <option>4 Bedrooms</option>
                    <option>5+ Bedrooms</option>
                    <option>N/A (Commercial)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Bathrooms</label>
                  <select value={bathrooms} onChange={(e) => setBathrooms(e.target.value)} className="form-select">
                    <option>1 Bathroom</option>
                    <option>2 Bathrooms</option>
                    <option>3 Bathrooms</option>
                    <option>4+ Bathrooms</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Approx. Size <span className="font-normal text-[#202522]/40">(optional)</span></label>
                  <input
                    type="text"
                    placeholder="e.g. 1200 sq ft"
                    value={approxSize}
                    onChange={(e) => setApproxSize(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Notes <span className="font-normal text-[#202522]/40">(optional)</span></label>
                <textarea
                  placeholder="e.g. Focus on kitchen, pet hair removal, please bring your own equipment..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-textarea"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 5 — SCHEDULE */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)]">
                <h2 className="type-h3 text-[#202522]">When works for you?</h2>
                <p className="text-sm text-[#202522]/50 mt-1">Optional — we can confirm the date after quoting.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Preferred Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Time</label>
                  <select value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} className="form-select">
                    <option>Morning (8am – 12pm)</option>
                    <option>Afternoon (12pm – 4pm)</option>
                    <option>Flexible / Anytime</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 6 — PHOTOS */}
          {step === 6 && (
            <motion.div
              key="step6"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)] flex items-center justify-between">
                <h2 className="type-h3 text-[#202522]">Share photos of the space.</h2>
                <span className="type-label">Optional</span>
              </div>

              <p className="text-sm text-[#202522]/60 leading-relaxed">
                Photos help us understand the space and prepare a more accurate quote. You can also share them via WhatsApp after submitting.
              </p>

              {/* Upload area */}
              <div
                className="border border-dashed border-[rgba(32,37,34,0.2)] bg-white p-10 text-center space-y-4"
                style={{ borderRadius: "4px" }}
              >
                <p className="text-sm font-bold text-[#202522]">Drag & drop photos or click to select</p>
                <button
                  type="button"
                  onClick={() => setPhotos([...photos, `photo_${photos.length + 1}.jpg`])}
                  className="btn btn-secondary btn-sm"
                >
                  + ADD PHOTO
                </button>
                {photos.length > 0 && (
                  <div className="pt-2 space-y-1">
                    {photos.map((p, i) => (
                      <p key={i} className="text-xs text-[#202522]/60">{p}</p>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* STEP 7 — CONTACT */}
          {step === 7 && (
            <motion.div
              key="step7"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              className="space-y-6"
            >
              <div className="pb-4 border-b border-[rgba(32,37,34,0.12)]">
                <h2 className="type-h3 text-[#202522]">Your details.</h2>
              </div>

              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Kamani Perera"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="form-input"
                />
                {errors.fullName && <p className="form-error">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    placeholder="e.g. 077 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-input"
                  />
                  {errors.phone && <p className="form-error">{errors.phone}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email <span className="font-normal text-[#202522]/40">(optional)</span></label>
                  <input
                    type="email"
                    placeholder="e.g. name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              {/* Summary */}
              <div className="border-t border-[rgba(32,37,34,0.12)] pt-6 space-y-2">
                <p className="type-label mb-3">YOUR REQUEST SUMMARY</p>
                <p className="text-sm text-[#202522]/70"><strong className="text-[#202522]">Location:</strong> {city}, {district}</p>
                <p className="text-sm text-[#202522]/70"><strong className="text-[#202522]">Space:</strong> {spaceType} — {bedrooms}, {bathrooms}</p>
                <p className="text-sm text-[#202522]/70"><strong className="text-[#202522]">Services:</strong> {selectedServices.join(", ")}</p>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-10 pt-10 border-t border-[rgba(32,37,34,0.12)]">
          {submitError && (
            <p className="mb-6 text-sm font-medium text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded">
              {submitError}
            </p>
          )}
          <div className="flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                disabled={isLoading}
                className="btn btn-secondary btn-sm"
              >
                ← BACK
              </button>
            ) : (
              <div />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary"
              >
                CONTINUE →
              </button>
            ) : (
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary btn-lg"
                style={{ opacity: isLoading ? 0.7 : 1 }}
              >
                {isLoading ? "SENDING…" : "REQUEST A QUOTE →"}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default function QuotePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 container pt-28 pb-20 min-h-[80vh]" id="main-content">
        <Suspense fallback={
          <div className="py-20 text-center">
            <p className="type-label">Loading...</p>
          </div>
        }>
          <QuoteContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
