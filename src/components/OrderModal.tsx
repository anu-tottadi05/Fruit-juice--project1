/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Check, ShoppingBag, Send, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialItem: string | null;
  itemPrice: string | null;
  category: string | null;
}

export default function OrderModal({
  isOpen,
  onClose,
  initialItem,
  itemPrice,
  category,
}: OrderModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    quantity: 1,
    selectedItem: "",
    paymentMethod: "cod",
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    if (initialItem) {
      setFormData((prev) => ({
        ...prev,
        selectedItem: initialItem,
        quantity: 1,
      }));
    }
  }, [initialItem, isOpen]);

  // Handle inputs
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Full name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s\-()]{7,15}$/.test(formData.phone)) {
      tempErrors.phone = "Provide a valid phone number (e.g. +1 555-0199)";
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Provide a valid email address";
    }
    if (!formData.address.trim()) tempErrors.address = "Delivery address is required";
    if (!formData.selectedItem) tempErrors.selectedItem = "Please select a product or service";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const calculateTotal = () => {
    if (!itemPrice) return "Custom quote";
    const numericPart = parseFloat(itemPrice.replace(/[^0-9.]/g, ""));
    if (isNaN(numericPart)) return itemPrice;
    const currency = itemPrice.replace(/[0-9.]/g, "").trim() || "$";
    return `${currency}${(numericPart * formData.quantity).toFixed(2)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      const generatedId = "FJ-" + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  // Generate customized message for WhatsApp redirection
  const handleWhatsAppRedirect = () => {
    const textMessage = `Hello Fruit Juice! 🍎\nMy Order Details:\n----------------------\n*Order ID:* ${orderId}\n*Item:* ${formData.selectedItem}\n*Quantity:* ${formData.quantity}\n*Total:* ${calculateTotal()}\n*Payment:* ${formData.paymentMethod.toUpperCase()}\n----------------------\n*Customer Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Delivery Address:* ${formData.address}\n*Notes:* ${formData.notes || "None"}\n\nPlease confirm my freshness dispatch! ✨`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/15550199?text=${encoded}`, "_blank");
  };

  const handleReset = () => {
    setIsSuccess(false);
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      quantity: 1,
      selectedItem: "",
      paymentMethod: "cod",
      notes: "",
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
          id="order-popup-modal"
        >
          {/* Top colored aesthetic bar */}
          <div className="h-2 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-emerald-500" />

          {/* Close trigger */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSuccess ? (
            <div className="p-6 md:p-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-orange-100 p-2 text-orange-600 dark:bg-orange-950 dark:text-orange-400">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Place Your Order
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Get premium fruits cold-pressed and delivered fresh
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Selected Item Detail */}
                <div className="rounded-2xl bg-neutral-50 p-4 dark:bg-slate-800/50">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                    Selected Flavor/Plan
                  </span>
                  <div className="mt-1 flex items-center justify-between gap-4">
                    <span className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">
                      {formData.selectedItem || "No item selected"}
                    </span>
                    <span className="shrink-0 font-display font-bold text-orange-600 dark:text-orange-400">
                      {itemPrice || "Free"}
                    </span>
                  </div>

                  {category === "juice" && (
                    <div className="mt-3 flex items-center justify-between border-t border-slate-200/65 pt-3 dark:border-slate-700">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        Quantity
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              quantity: Math.max(1, prev.quantity - 1),
                            }))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow-xs border border-slate-200 text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-slate-800 dark:text-white">
                          {formData.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              quantity: Math.min(50, prev.quantity + 1),
                            }))
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white shadow-xs border border-slate-200 text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Form Fields wrapped */}
                <div className="max-h-[280px] overflow-y-auto pr-1 space-y-3 no-scrollbar">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    />
                    {errors.name && (
                      <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Contact Number & Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 555-0199"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                      />
                      {errors.phone && (
                        <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </span>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                      />
                      {errors.email && (
                        <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Delivery Address */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Delivery Address *
                    </label>
                    <textarea
                      name="address"
                      rows={2}
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Fresh Lane, Squeeze City"
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white resize-none"
                    />
                    {errors.address && (
                      <span className="mt-1 flex items-center gap-1 text-[11px] text-red-500">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.address}
                      </span>
                    )}
                  </div>

                  {/* Payment Method Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Payment Method
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    >
                      <option value="cod">Cash on Delivery (COD)</option>
                      <option value="card">Credit or Debit Card</option>
                      <option value="transfer">Direct Bank Transfer</option>
                      <option value="whatsapp">WhatsApp Pay</option>
                    </select>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Custom Instructions / Preferences (Optional)
                    </label>
                    <input
                      type="text"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="No ice, extra sweetness, corporate timing etc."
                      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 focus:border-orange-500 focus:outline-hidden dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                    />
                  </div>
                </div>

                {/* Pricing Summary Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
                  <div>
                    <span className="text-xs text-slate-400 dark:text-slate-500">Total Bill</span>
                    <p className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                      {calculateTotal()}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 font-display font-semibold text-white shadow-md shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Reserving...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Confirm Order</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="p-8 text-center flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 mb-4"
              >
                <Check className="h-8 w-8 stroke-[3px]" />
              </motion.div>

              <h3 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                Order Received!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
                Your high-quality juice is getting prepared in a completely hygienic environment with premium fruits.
              </p>

              {/* Order summary invoice snippet */}
              <div className="w-full text-left rounded-2xl bg-neutral-50 dark:bg-slate-800 p-4 border border-slate-100 dark:border-slate-800 mb-6 font-mono text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <div className="flex justify-between font-bold text-slate-800 dark:text-white pb-2 border-b border-dashed border-slate-200 dark:border-slate-700">
                  <span>ORDER DETAILS</span>
                  <span>#{orderId}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span>Customer:</span>
                  <span className="font-sans font-medium text-slate-800 dark:text-white">{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Product/Plan:</span>
                  <span className="font-sans font-medium text-slate-800 dark:text-white max-w-[200px] text-right truncate">
                    {formData.selectedItem} {category === "juice" ? `x${formData.quantity}` : ""}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Method:</span>
                  <span>{formData.paymentMethod.toUpperCase()}</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-200 dark:border-slate-700 pt-2 font-bold text-slate-800 dark:text-white">
                  <span>Total Amount:</span>
                  <span className="text-sm text-orange-600 dark:text-orange-400 font-sans">{calculateTotal()}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full">
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 font-display font-semibold text-white hover:bg-[#20ba59] active:scale-95 transition-all cursor-pointer shadow-md shadow-emerald-500/10"
                >
                  <svg
                    className="h-5 w-5 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.452 4.767 1.453 5.4 0 9.792-4.393 9.795-9.798.002-2.618-1.012-5.08-2.859-6.93C16.425 2.03 13.965 1.017 11.36 1.017c-5.403 0-9.8 4.394-9.803 9.797-.001 2.09.547 4.137 1.588 5.922L2.146 21.8l5.228-1.371z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 flex items-center justify-center rounded-xl bg-slate-100 px-5 py-3 font-display font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all cursor-pointer"
                >
                  Close Receipt
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
