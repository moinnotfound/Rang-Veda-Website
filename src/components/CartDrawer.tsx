/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CartItem, Product } from "../types";
import { X, ShoppingBag, Trash2, Gift, Sparkles, MapPin, CheckCircle, ArrowRight, Flame } from "lucide-react";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [giftWrap, setGiftWrap] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'preparations' | 'success'>('cart');
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrapFee = giftWrap ? 250 : 0;
  const total = subtotal + giftWrapFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && address && phone) {
      setCheckoutStep('preparations');
      // After a gorgeous simulated period of craft preparation, show success!
      setTimeout(() => {
        setCheckoutStep('success');
      }, 4000);
    }
  };

  const handleResetCheckout = () => {
    onClearCart();
    setCheckoutStep('cart');
    setGiftWrap(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            if (checkoutStep !== 'preparations') onClose();
          }}
          className="absolute inset-0 bg-[#211915]/75 backdrop-blur-sm cursor-pointer"
        />

        {/* Drawer Panel container */}
        <div className="absolute inset-y-0 right-0 max-w-full flex">
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="w-screen max-w-md bg-[#F3E9DA] border-l-2 border-[#D9A441] shadow-2xl flex flex-col justify-between"
          >
            {/* 1. HEADER SECTION */}
            <div className="p-6 border-b border-[#D9A441]/20 flex justify-between items-center bg-[#E8DEC9]/50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#6E1423]" />
                <span className="font-serif text-lg font-medium text-[#211915]">Altar Basket</span>
                <span className="text-[10px] font-mono bg-[#6E1423] text-[#F3E9DA] px-2 py-0.5 rounded-full border border-[#D9A441]">
                  {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                </span>
              </div>
              
              {checkoutStep !== 'preparations' && (
                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="text-[#211915] hover:text-[#6E1423] p-1 bg-[#F3E9DA] border border-[#D9A441]/15 rounded-full hover:bg-[#E8DEC9] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* 2. BODY SCROLLING CONTENT */}
            <div className="flex-grow overflow-y-auto p-6">
              
              {/* CART STEP */}
              {checkoutStep === 'cart' && (
                <div className="flex flex-col gap-6">
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
                      <div className="p-4 bg-[#E8DEC9] rounded-full border border-[#D9A441]/20 text-[#6E1423]/40">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <span className="font-serif text-md text-[#211915]/60 italic">Your altar basket lies in pristine silence.</span>
                      <button
                        onClick={onClose}
                        className="mt-2 text-[10px] tracking-widest font-mono font-bold bg-[#6E1423] text-[#F3E9DA] border border-[#D9A441] px-6 py-3 rounded-md hover:bg-[#0B4F4A] transition-colors uppercase cursor-pointer"
                      >
                        Browse Formulations
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Products list */}
                      <div className="flex flex-col gap-4">
                        {cartItems.map((item) => (
                          <div
                            key={item.product.id}
                            className="flex gap-4 p-3 bg-[#E8DEC9]/30 rounded-lg border border-[#D9A441]/10 items-center justify-between"
                          >
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-16 h-16 object-contain rounded bg-[#E8DEC9] border border-[#D9A441]/10 p-1 mix-blend-multiply"
                            />

                            <div className="flex-grow flex flex-col min-w-0">
                              <span className="text-[10px] font-mono text-[#D9A441] tracking-wider font-bold uppercase">
                                {item.product.category}
                              </span>
                              <h4 className="font-serif text-[13px] font-medium text-[#211915] truncate">
                                {item.product.name}
                              </h4>
                              <span className="text-xs font-mono text-[#6E1423] font-semibold mt-0.5">
                                ₹{item.product.price.toLocaleString("en-IN")}
                              </span>
                              
                              {/* Qty controller inside list */}
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-[10px] font-mono text-[#211915]/50">QTY:</span>
                                <div className="flex items-center border border-[#D9A441]/30 rounded bg-[#F3E9DA] overflow-hidden text-[10px] font-mono">
                                  <button
                                    onClick={() => onUpdateQty(item.product.id, Math.max(1, item.quantity - 1))}
                                    className="px-2 py-0.5 hover:bg-[#E8DEC9]"
                                  >
                                    -
                                  </button>
                                  <span className="px-3 py-0.5 font-bold">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                                    className="px-2 py-0.5 hover:bg-[#E8DEC9]"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Trash button */}
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-[#211915]/40 hover:text-[#6E1423] p-2 hover:bg-[#E8DEC9]/50 rounded-full transition-colors cursor-pointer"
                              title="Demanifest item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* JO MALONE STYLE GIFT WRAP ACCORDION */}
                      <div className="border border-[#D9A441]/35 rounded-lg p-4 bg-[#6E1423]/5 flex flex-col gap-3 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-[#D9A441]/10 rounded-full blur-2xl pointer-events-none"></div>
                        
                        <div className="flex items-start gap-3 justify-between">
                          <div className="flex gap-2.5 items-start">
                            <Gift className="w-5 h-5 text-[#6E1423] mt-0.5" />
                            <div>
                              <span className="font-serif text-[13px] font-bold text-[#6E1423] flex items-center gap-1.5">
                                Ceremonial Marigold Velvet Gift Wrapping
                              </span>
                              <p className="text-[11px] text-[#211915]/75 leading-relaxed mt-0.5 font-sans">
                                Wrapped in rich crimson-maroon velvet cotton fabric, sealed with aromatic red wax and bound with high-quality copper twine, finished with dry marigold petals.
                              </p>
                            </div>
                          </div>
                          
                          <input
                            type="checkbox"
                            checked={giftWrap}
                            onChange={(e) => setGiftWrap(e.target.checked)}
                            className="w-4.5 h-4.5 accent-[#6E1423] rounded border-gray-300 mt-1 cursor-pointer"
                          />
                        </div>
                        {giftWrap && (
                          <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-[10px] font-mono tracking-wider text-[#6E1423] font-bold border-t border-[#D9A441]/20 pt-2.5 flex items-center gap-1"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                            <span>CEREMONIAL GIFT WRAPPING ADDED (+₹250)</span>
                          </motion.div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* SHIPPING & RITUAL DETAILS STEP */}
              {checkoutStep === 'shipping' && (
                <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-5">
                  <div className="bg-[#6E1423]/5 border border-[#D9A441]/30 p-4 rounded-lg flex flex-col gap-1.5">
                    <span className="font-serif text-xs font-bold text-[#6E1423] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D9A441]" /> Shipping Address & Veda Registry
                    </span>
                    <p className="text-[11px] text-[#211915]/70 leading-normal font-sans">
                      Our artisans hand-pack every formulation with ritual respect. Please provide your coordinates below to direct our messengers.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs font-mono">
                    <label className="text-[#211915]/60 font-bold uppercase">RECIPIENT DEVOTEE NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Meera Ramanujan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-[#E8DEC9]/50 border border-[#D9A441]/40 rounded p-2.5 outline-none font-sans text-sm text-[#211915]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs font-mono">
                    <label className="text-[#211915]/60 font-bold uppercase">SHIPPING RESIDENCE / LANDMARK *</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Street, Haveli/Apartment number, Landmark, City, Pincode"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="bg-[#E8DEC9]/50 border border-[#D9A441]/40 rounded p-2.5 outline-none font-sans text-sm text-[#211915] resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5 text-xs font-mono">
                    <label className="text-[#211915]/60 font-bold uppercase">MESSENGER CALL NUMBER (MOBILE) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-[#E8DEC9]/50 border border-[#D9A441]/40 rounded p-2.5 outline-none font-sans text-sm text-[#211915]"
                    />
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-[#211915]/50 font-mono tracking-wider mt-2 justify-center">
                    <CheckCircle className="w-3.5 h-3.5 text-[#0B4F4A]" />
                    <span>SECURE SECRETS · ZERO MOCK TELEMETRY RECORDED</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] border border-[#D9A441]/40 py-3.5 rounded font-mono font-bold text-xs tracking-widest uppercase transition-colors shadow mt-4 cursor-pointer"
                  >
                    AUTHORIZE RITUAL DISPATCH
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setCheckoutStep('cart')}
                    className="w-full border border-[#211915]/20 hover:bg-[#E8DEC9]/30 py-2.5 rounded font-mono text-[10px] tracking-widest text-[#211915]/70 uppercase transition-all cursor-pointer"
                  >
                    Return to Basket
                  </button>
                </form>
              )}

              {/* HAND-CRAFT PREPARATIONS CINEMATIC LOADING STATE */}
              {checkoutStep === 'preparations' && (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                  {/* Decorative Diya Loading Flicker Spinner */}
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    {/* Ring spinning */}
                    <div className="absolute inset-0 rounded-full border-2 border-t-[#6E1423] border-[#D9A441]/10 animate-spin"></div>
                    {/* Diya flame center */}
                    <motion.div
                      animate={{ scale: [1, 1.15, 0.95, 1.05, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="text-[#D9A441]"
                    >
                      <Flame className="w-10 h-10 drop-shadow-[0_0_12px_rgba(217,164,65,0.6)]" />
                    </motion.div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] tracking-[0.2em] font-mono font-bold text-[#D9A441] uppercase">Artisanal Workshop</span>
                    <h3 className="font-serif text-lg font-medium text-[#211915]">Preparing Your Self-Care Altar...</h3>
                  </div>

                  {/* Staggered progress logs simulating luxurious preparation */}
                  <div className="w-full bg-[#E8DEC9]/50 border border-[#D9A441]/20 p-4 rounded-md text-left flex flex-col gap-3 font-mono text-[10px] text-[#211915]/80">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-emerald-600">✓</span>
                      <span>Selecting wild-crafted sandalwood blocks...</span>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-emerald-600">✓</span>
                      <span>Trimming sandalwood-oil cotton wicks...</span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                      className="flex items-center gap-2"
                    >
                      <span className="text-[#D9A441] animate-pulse">●</span>
                      <span>{giftWrap ? "Folding crimson velvet & sealing with stamp..." : "Enclosing inside gold-foil press boxes..."}</span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 3 }}
                      className="flex items-center gap-2 text-[#211915]/40"
                    >
                      <span>○</span>
                      <span>Generating secure Vedic registry token...</span>
                    </motion.div>
                  </div>

                  <p className="text-[11px] font-sans leading-relaxed text-[#211915]/60 italic">
                    "Self-care is the slow, deliberate work of honoring the body."
                  </p>
                </div>
              )}

              {/* RITUAL ORDER SUCCESS STEP */}
              {checkoutStep === 'success' && (
                <div className="flex flex-col items-center justify-center py-10 text-center gap-6">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full border border-emerald-500 flex items-center justify-center text-emerald-600">
                    <CheckCircle className="w-8 h-8" />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono tracking-[0.25em] text-[#D9A441] font-bold uppercase">RITUAL EN ROUTE</span>
                    <h3 className="font-serif text-xl font-medium text-[#211915]">Devotion Concluded</h3>
                    <p className="text-[12px] font-sans text-[#211915]/80 px-4 mt-2">
                      Blessed recipient <strong>{name}</strong>, your sanctuary apothecary parcel has been logged securely inside the Rang & Veda archives. Our local messengers have initiated transport.
                    </p>
                  </div>

                  {/* Summary card details */}
                  <div className="w-full border-t-2 border-b-2 border-dashed border-[#D9A441]/30 py-4 flex flex-col gap-2 font-mono text-[11px] text-[#211915]/75">
                    <div className="flex justify-between">
                      <span>Veda Token:</span>
                      <span className="font-bold text-[#6E1423]">RV-827391</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Offering Total:</span>
                      <span className="font-bold">₹{total.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Messenger Call:</span>
                      <span className="font-bold">{phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Destination:</span>
                      <span className="font-bold truncate max-w-[200px]">{address}</span>
                    </div>
                  </div>

                  <div className="bg-[#6E1423]/5 p-4 rounded-md border border-[#6E1423]/15 text-left text-xs font-serif leading-relaxed text-[#6E1423]">
                    <span className="font-bold uppercase tracking-wider block font-mono text-[9px] mb-1">Vedic Blessing</span>
                    "May peace settle in your speech, purification in your touch, and quiet absolute in your dwelling place."
                  </div>

                  <button
                    onClick={handleResetCheckout}
                    className="w-full bg-[#211915] hover:bg-[#6E1423] text-[#F3E9DA] py-3 rounded-md font-mono text-[10px] tracking-widest font-bold uppercase transition-all shadow cursor-pointer"
                  >
                    CONCLUDE & RETURN
                  </button>
                </div>
              )}

            </div>

            {/* 3. FOOTER CALCULATIONS (Only shown in cart/shipping steps) */}
            {(checkoutStep === 'cart' || checkoutStep === 'shipping') && cartItems.length > 0 && (
              <div className="p-6 border-t border-[#D9A441]/20 bg-[#E8DEC9]/50 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5 font-mono text-xs text-[#211915]/80">
                  <div className="flex justify-between">
                    <span>FORMULATION SUBTOTAL:</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {giftWrap && (
                    <div className="flex justify-between text-[#6E1423]">
                      <span>VELVET GIFT PACKAGING:</span>
                      <span>+₹250</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#211915]/50">
                    <span>MESSENGER DISPATCH (SHIPPING):</span>
                    <span className="text-emerald-700 font-bold uppercase">GRATIS</span>
                  </div>
                  
                  <div className="flex justify-between border-t border-[#D9A441]/30 pt-3.5 text-sm text-[#211915] font-bold">
                    <span>ALTAR TOTAL:</span>
                    <span className="text-[#6E1423] text-lg font-bold">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {checkoutStep === 'cart' && (
                  <button
                    onClick={() => setCheckoutStep('shipping')}
                    className="w-full bg-[#6E1423] hover:bg-[#0B4F4A] text-[#F3E9DA] py-4 rounded-md font-mono text-xs tracking-widest font-bold uppercase transition-all duration-300 shadow flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>SECURE CHEQUE OUTWARD</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
