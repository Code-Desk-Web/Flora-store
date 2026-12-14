import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Wallet,
  X,
} from 'lucide-react';
import { CartItem, SHIPPING_AREAS, ShippingAreaId } from '../data/storeData';
import { formatPrice, Language, PRODUCT_COPY_AR, UI_COPY } from '../data/translations';
import { ProductVisual } from './ProductVisual';
import { placeOrder } from '../lib/supabase';

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type PaymentMethod = 'cod' | 'instapay' | 'vodafone-cash';
type DrawerStep = 'bag' | 'checkout' | 'confirmed';

interface ConfirmedOrderSummary {
  reference: string;
  fullName: string;
  phone: string;
  shippingAreaId: ShippingAreaId;
  address: string;
  notes: string;
  paymentMethod: PaymentMethod;
  senderAccount: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

const ARABIC_DIGIT_MAP: Record<string, string> = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

function normalizeAndValidateEgyptMobile(raw: string): string | null {
  const westernized = raw.replace(/[٠-٩]/g, (d) => ARABIC_DIGIT_MAP[d] ?? d);
  let digits = westernized.replace(/[\s\-()]/g, '');

  if (digits.startsWith('+20')) {
    digits = digits.slice(3);
  } else if (digits.startsWith('0020')) {
    digits = digits.slice(4);
  }

  if (/^1[0125]\d{8}$/.test(digits)) {
    digits = `0${digits}`;
  }

  if (/^01[0125]\d{8}$/.test(digits)) {
    return digits;
  }

  return null;
}

function validateInstaPaySender(raw: string): string | null {
  const mobile = normalizeAndValidateEgyptMobile(raw);
  if (mobile) return mobile;

  const trimmed = raw.trim();
  const cleanHandle = trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;
  if (
    /[a-zA-Z]/.test(cleanHandle) &&
    /^[a-zA-Z0-9._-]{3,30}(@[a-zA-Z0-9.-]{2,30})?$/.test(cleanHandle)
  ) {
    return trimmed;
  }

  return null;
}

export function CartDrawer({
  isOpen,
  lang,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [selectedArea, setSelectedArea] = useState<ShippingAreaId | ''>('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [senderAccount, setSenderAccount] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState('');
  const [phoneError, setPhoneError] = useState(false);
  const [senderError, setSenderError] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrderSummary | null>(null);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const senderInputRef = useRef<HTMLInputElement>(null);

  const copy = UI_COPY[lang].cart;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length > 0 && step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    if (items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const selectedAreaObj = SHIPPING_AREAS.find((area) => area.id === selectedArea) ?? null;
  const deliveryFee = selectedAreaObj ? selectedAreaObj.fee : 0;
  const total = subtotal + deliveryFee;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const getPaymentLabel = (method: PaymentMethod) => {
    if (method === 'instapay') return copy.paymentMethods.instapay.label;
    if (method === 'vodafone-cash') return copy.paymentMethods.vodafoneCash.label;
    return copy.paymentMethods.cod.label;
  };

  const getAreaLabel = (areaId: ShippingAreaId) => {
    const found = SHIPPING_AREAS.find((area) => area.id === areaId);
    return found ? found.label[lang] : '';
  };

  const handleSelectPaymentMethod = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setSenderError(false);
    setFormError('');
  };

  const validateSenderForMethod = (method: PaymentMethod, value: string): string | null => {
    if (method === 'instapay') return validateInstaPaySender(value);
    if (method === 'vodafone-cash') return normalizeAndValidateEgyptMobile(value);
    return '';
  };

  const handleConfirmOrder = async (event: FormEvent) => {
    event.preventDefault();
    if (isSending) return;

    const normalizedPhone = normalizeAndValidateEgyptMobile(phone);

    if (!fullName.trim() || !selectedArea || !address.trim()) {
      setPhoneError(!phone.trim() || !normalizedPhone);
      if (paymentMethod !== 'cod') {
        setSenderError(!validateSenderForMethod(paymentMethod, senderAccount));
      } else {
        setSenderError(false);
      }
      setFormError(copy.validationRequired);
      return;
    }

    if (!normalizedPhone) {
      setPhoneError(true);
      setSenderError(false);
      setFormError(copy.validationPhoneInvalid);
      phoneInputRef.current?.focus();
      phoneInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    let validatedSender = '';
    if (paymentMethod !== 'cod') {
      const checkedSender = validateSenderForMethod(paymentMethod, senderAccount);
      if (!checkedSender) {
        const msg =
          paymentMethod === 'instapay'
            ? copy.paymentMethods.instapay.senderError
            : copy.paymentMethods.vodafoneCash.senderError;
        setPhoneError(false);
        setSenderError(true);
        setFormError(msg);
        senderInputRef.current?.focus();
        senderInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      validatedSender = checkedSender;
    }

    setPhoneError(false);
    setSenderError(false);
    setFormError('');
    setIsSending(true);
    let code: string;
    try {
      const orderId = await placeOrder({
        fullName: fullName.trim(),
        phone: normalizedPhone,
        areaId: selectedArea,
        address: address.trim(),
        notes: notes.trim(),
        paymentMethod,
        senderAccount: validatedSender,
        items: items.map((item) => ({ id: item.product.id, quantity: item.quantity })),
      });
      code = `FL-${orderId}`;
      items.forEach((item) => {
        if (item.product.stock !== undefined) item.product.stock -= item.quantity;
      });
    } catch (error) {
      console.error(error);
      setFormError(String(error).includes('out of stock') ? copy.outOfStock : copy.orderFailed);
      return;
    } finally {
      setIsSending(false);
    }
    setConfirmedOrder({
      reference: code,
      fullName: fullName.trim(),
      phone: normalizedPhone,
      shippingAreaId: selectedArea,
      address: address.trim(),
      notes: notes.trim(),
      paymentMethod,
      senderAccount: validatedSender,
      subtotal,
      deliveryFee,
      total,
    });
    setStep('confirmed');
    onClearCart();
  };

  const handleBrowseProducts = () => {
    onClose();
    setStep('bag');
    setConfirmedOrder(null);
    document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2B1921]/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex flex-col w-full max-w-md bg-white h-full shadow-2xl border-s border-[#F8C8DC]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 h-16 border-b border-[#F8C8DC]/70 bg-[#FFF9FB] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {step === 'checkout' ? (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setPhoneError(false);
                  setSenderError(false);
                  setStep('bag');
                }}
                aria-label={copy.backToBag}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A424C] hover:text-[#C2185B] transition-colors cursor-pointer py-1 pe-2"
              >
                {isRtl ? (
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copy.backToBag}</span>
              </button>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5 text-[#C2185B] shrink-0" aria-hidden="true" />
                <h2
                  id="cart-drawer-title"
                  className="font-display text-xl font-semibold text-[#2B1921] truncate"
                >
                  {copy.title}
                </h2>
                {step !== 'confirmed' && (
                  <span className="text-xs font-medium text-[#6E5660] tabular-nums shrink-0">
                    {copy.itemsLabel(totalItems)}
                  </span>
                )}
              </>
            )}
          </div>

          {step === 'checkout' && (
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-semibold text-[#2B1921] truncate"
            >
              {copy.checkoutTitle}
            </h2>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#5A424C] hover:bg-white hover:text-[#C2185B] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col items-center text-center px-2 py-6">
              <div className="w-14 h-14 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] flex items-center justify-center text-[#C2185B] mb-4">
                <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#2B1921]">
                {copy.orderConfirmed}
              </h3>
              <p className="mt-2 text-sm text-[#6E5660] max-w-[34ch]">
                {copy.orderConfirmedDesc(confirmedOrder.reference)}
              </p>

              {/* Confirmed Order Summary Receipt */}
              <div className="mt-6 w-full rounded-2xl bg-[#FFF9FB] border border-[#F8C8DC]/80 p-4 text-start space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5660]">{copy.receiptCustomer}</span>
                  <span className="font-medium text-[#2B1921] text-end">{confirmedOrder.fullName}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5660]">{copy.receiptPhone}</span>
                  <span dir="ltr" className="font-medium text-[#2B1921] tabular-nums">{confirmedOrder.phone}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5660]">{copy.receiptShippingArea}</span>
                  <span className="font-medium text-[#2B1921] text-end">{getAreaLabel(confirmedOrder.shippingAreaId)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5660] shrink-0">{copy.receiptAddress}</span>
                  <span className="font-medium text-[#2B1921] text-end">{confirmedOrder.address}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-[#6E5660]">{copy.receiptPayment}</span>
                  <span className="font-medium text-[#AD1457]">{getPaymentLabel(confirmedOrder.paymentMethod)}</span>
                </div>
                {confirmedOrder.senderAccount && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6E5660]">{copy.receiptTransferredFrom}</span>
                    <span dir="ltr" className="font-medium text-[#2B1921] tabular-nums">{confirmedOrder.senderAccount}</span>
                  </div>
                )}
                {confirmedOrder.notes && (
                  <div className="flex justify-between gap-3">
                    <span className="text-[#6E5660] shrink-0">{copy.receiptNotes}</span>
                    <span className="font-medium text-[#2B1921] text-end">{confirmedOrder.notes}</span>
                  </div>
                )}

                <div className="pt-2.5 mt-2.5 border-t border-[#F8C8DC]/70 space-y-1.5">
                  <div className="flex justify-between text-[#6E5660]">
                    <span>{copy.subtotal}</span>
                    <span className="tabular-nums">{formatPrice(confirmedOrder.subtotal, lang)}</span>
                  </div>
                  <div className="flex justify-between text-[#6E5660]">
                    <span>{copy.deliveryFeeLabel}</span>
                    <span className="tabular-nums">{formatPrice(confirmedOrder.deliveryFee, lang)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#2B1921] text-base pt-1">
                    <span>{copy.totalLabel}</span>
                    <span className="text-[#AD1457] tabular-nums">{formatPrice(confirmedOrder.total, lang)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBrowseProducts}
                className="mt-6 w-full h-12 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#AD1457] transition-colors cursor-pointer"
              >
                {copy.continueShopping}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-10">
              <div className="w-14 h-14 rounded-full bg-[#FFF9FB] border border-[#F8C8DC] flex items-center justify-center text-[#C2185B] mb-4">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#2B1921]">
                {copy.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#6E5660] max-w-[30ch]">
                {copy.emptyDesc}
              </p>
              <button
                type="button"
                onClick={handleBrowseProducts}
                className="mt-6 px-6 py-3 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#AD1457] transition-colors cursor-pointer"
              >
                {copy.browseProducts}
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-4">
              <ul className="divide-y divide-[#F8C8DC]/55">
                {items.map(({ product, quantity }) => {
                  const localized = lang === 'ar' ? PRODUCT_COPY_AR[product.id] : null;
                  const displayName = localized?.name ?? product.name;
                  const displayShade = localized?.shadeName ?? product.shadeName;

                  return (
                    <li key={product.id} className="py-4 first:pt-1 flex gap-3.5">
                      <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#FFF9FB] border border-[#F8C8DC]/70 shrink-0">
                        <ProductVisual product={product} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#2B1921] truncate">
                              {displayName}
                            </h3>
                            <p className="text-xs text-[#6E5660] truncate">
                              {displayShade}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#AD1457] tabular-nums shrink-0">
                            {formatPrice(product.price * quantity, lang)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-[#F8C8DC] bg-[#FFF9FB] h-8 px-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                              aria-label={copy.decreaseAria(displayName)}
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#2B1921] hover:text-[#C2185B] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums text-[#2B1921]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                              aria-label={copy.increaseAria(displayName)}
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[#2B1921] hover:text-[#C2185B] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={copy.removeAria(displayName)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#6E5660] hover:text-[#C2185B] transition-colors cursor-pointer py-1 px-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{copy.remove}</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            /* Checkout Form Step */
            <form id="flora-checkout-form" onSubmit={handleConfirmOrder} noValidate className="space-y-6">
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C2185B] bg-[#FFF9FB] px-3.5 py-2.5 text-xs font-medium text-[#AD1457]"
                >
                  {formError}
                </div>
              )}

              {/* Customer & Shipping Area Details */}
              <div className="space-y-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AD1457]">
                  {copy.customerSectionTitle}
                </h3>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                    {copy.fullNameLabel} <span className="text-[#C2185B]">*</span>
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={copy.fullNamePlaceholder}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none focus:border-[#C2185B] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                    {copy.phoneLabel} <span className="text-[#C2185B]">*</span>
                  </label>
                  <input
                    ref={phoneInputRef}
                    id="checkout-phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    required
                    aria-invalid={phoneError}
                    aria-describedby={phoneError ? 'checkout-phone-error' : undefined}
                    value={phone}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      setPhone(nextVal);
                      if (phoneError && normalizeAndValidateEgyptMobile(nextVal)) {
                        setPhoneError(false);
                        setFormError('');
                      } else if (formError && !phoneError) {
                        setFormError('');
                      }
                    }}
                    placeholder={copy.phonePlaceholder}
                    className={`w-full h-11 px-3.5 rounded-xl border text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none focus:bg-white transition-colors ${
                      phoneError
                        ? 'border-[#C2185B] ring-2 ring-[#C2185B]/20 bg-white'
                        : 'border-[#F8C8DC] bg-[#FFF9FB] focus:border-[#C2185B]'
                    } ${isRtl ? 'text-right' : 'text-left'}`}
                  />
                  {phoneError && (
                    <p id="checkout-phone-error" className="mt-1.5 text-xs font-medium text-[#C2185B]">
                      {copy.validationPhoneInvalid}
                    </p>
                  )}
                </div>

                {/* Shipping Area Select Dropdown (Area names only) */}
                <div>
                  <label htmlFor="checkout-area" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                    {copy.shippingAreaLabel} <span className="text-[#C2185B]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="checkout-area"
                      required
                      value={selectedArea}
                      onChange={(e) => {
                        setSelectedArea(e.target.value as ShippingAreaId | '');
                        if (formError) setFormError('');
                      }}
                      className={`w-full h-11 rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] text-sm appearance-none cursor-pointer focus:outline-none focus:border-[#C2185B] focus:bg-white transition-colors ${
                        selectedArea ? 'text-[#2B1921] font-medium' : 'text-[#9A818B]'
                      } ${isRtl ? 'pr-3.5 pl-10' : 'pl-3.5 pr-10'}`}
                    >
                      <option value="" disabled>
                        {copy.shippingAreaPlaceholder}
                      </option>
                      {SHIPPING_AREAS.map((area) => (
                        <option key={area.id} value={area.id} className="text-[#2B1921]">
                          {area.label[lang]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-4 h-4 text-[#AD1457] ${
                        isRtl ? 'left-3.5' : 'right-3.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Automatic Delivery Fee Display right beneath the area dropdown */}
                  {selectedAreaObj ? (
                    <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#FFF9FB] border border-[#F8C8DC]/80 px-3 py-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#5A424C]">
                        <MapPin className="w-3.5 h-3.5 text-[#C2185B] shrink-0" aria-hidden="true" />
                        <span>
                          {copy.shippingAreaSelectedFee(
                            selectedAreaObj.label[lang],
                            formatPrice(selectedAreaObj.fee, lang)
                          )}
                        </span>
                      </span>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-[#8D717C]">
                      {copy.shippingAreaHelper}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                    {copy.addressLabel} <span className="text-[#C2185B]">*</span>
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder={copy.addressPlaceholder}
                    className="w-full p-3.5 rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none focus:border-[#C2185B] focus:bg-white transition-colors resize-none"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-notes" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                    {copy.notesLabel}
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.notesPlaceholder}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none focus:border-[#C2185B] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#AD1457]">
                  {copy.paymentSectionTitle}
                </h3>

                <div className="space-y-2.5" role="radiogroup" aria-label={copy.paymentSectionTitle}>
                  {/* Option 1: Cash on Delivery */}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'cod'}
                    onClick={() => handleSelectPaymentMethod('cod')}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#C2185B] bg-[#FFF9FB] shadow-xs'
                        : 'border-[#F8C8DC]/80 bg-white hover:border-[#F8C8DC]'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                        paymentMethod === 'cod'
                          ? 'bg-[#C2185B] text-white'
                          : 'bg-[#FFF9FB] text-[#C2185B] border border-[#F8C8DC]'
                      }`}
                    >
                      <Banknote className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2B1921]">
                        {copy.paymentMethods.cod.label}
                      </p>
                      <p className="text-xs text-[#6E5660]">
                        {copy.paymentMethods.cod.subtitle}
                      </p>
                    </div>
                  </button>

                  {/* Option 2: InstaPay */}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'instapay'}
                    onClick={() => handleSelectPaymentMethod('instapay')}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                      paymentMethod === 'instapay'
                        ? 'border-[#C2185B] bg-[#FFF9FB] shadow-xs'
                        : 'border-[#F8C8DC]/80 bg-white hover:border-[#F8C8DC]'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                        paymentMethod === 'instapay'
                          ? 'bg-[#C2185B] text-white'
                          : 'bg-[#FFF9FB] text-[#C2185B] border border-[#F8C8DC]'
                      }`}
                    >
                      <Smartphone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2B1921]">
                        {copy.paymentMethods.instapay.label}
                      </p>
                      <p className="text-xs text-[#6E5660]">
                        {copy.paymentMethods.instapay.subtitle}
                      </p>
                    </div>
                  </button>

                  {/* Option 3: Vodafone Cash */}
                  <button
                    type="button"
                    role="radio"
                    aria-checked={paymentMethod === 'vodafone-cash'}
                    onClick={() => handleSelectPaymentMethod('vodafone-cash')}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border text-start transition-colors cursor-pointer ${
                      paymentMethod === 'vodafone-cash'
                        ? 'border-[#C2185B] bg-[#FFF9FB] shadow-xs'
                        : 'border-[#F8C8DC]/80 bg-white hover:border-[#F8C8DC]'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                        paymentMethod === 'vodafone-cash'
                          ? 'bg-[#C2185B] text-white'
                          : 'bg-[#FFF9FB] text-[#C2185B] border border-[#F8C8DC]'
                      }`}
                    >
                      <Wallet className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#2B1921]">
                        {copy.paymentMethods.vodafoneCash.label}
                      </p>
                      <p className="text-xs text-[#6E5660]">
                        {copy.paymentMethods.vodafoneCash.subtitle}
                      </p>
                    </div>
                  </button>
                </div>

                {/* InstaPay Instructions + Required Sender Input */}
                {paymentMethod === 'instapay' && (
                  <div className="rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] p-4 space-y-3 text-xs">
                    <p className="font-semibold text-[#AD1457]">
                      {copy.paymentMethods.instapay.instructionTitle}
                    </p>
                    <div className="space-y-1.5 text-[#2B1921]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#6E5660]">{copy.paymentMethods.instapay.handleLabel}</span>
                        <span dir="ltr" className="font-semibold select-all">{copy.paymentMethods.instapay.handleValue}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#6E5660]">{copy.paymentMethods.instapay.numberLabel}</span>
                        <span dir="ltr" className="font-semibold tabular-nums select-all">{copy.paymentMethods.instapay.numberValue}</span>
                      </div>
                    </div>
                    <p className="text-[#5A424C] leading-relaxed">
                      {copy.paymentMethods.instapay.note}
                    </p>
                    <div>
                      <label htmlFor="checkout-sender-instapay" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                        {copy.paymentMethods.instapay.senderLabel} <span className="text-[#C2185B]">*</span>
                      </label>
                      <input
                        ref={senderInputRef}
                        id="checkout-sender-instapay"
                        type="text"
                        dir="ltr"
                        required
                        aria-invalid={senderError}
                        aria-describedby={senderError ? 'checkout-sender-error' : undefined}
                        value={senderAccount}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setSenderAccount(nextVal);
                          if (senderError && validateInstaPaySender(nextVal)) {
                            setSenderError(false);
                            setFormError('');
                          } else if (formError && !senderError) {
                            setFormError('');
                          }
                        }}
                        placeholder={copy.paymentMethods.instapay.senderPlaceholder}
                        className={`w-full h-11 px-3 rounded-xl border text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none bg-white transition-colors ${
                          senderError
                            ? 'border-[#C2185B] ring-2 ring-[#C2185B]/20'
                            : 'border-[#F8C8DC] focus:border-[#C2185B]'
                        } ${isRtl ? 'text-right' : 'text-left'}`}
                      />
                      {senderError && (
                        <p id="checkout-sender-error" className="mt-1.5 text-xs font-medium text-[#C2185B]">
                          {copy.paymentMethods.instapay.senderError}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Vodafone Cash Instructions + Required Sender Wallet Input */}
                {paymentMethod === 'vodafone-cash' && (
                  <div className="rounded-xl border border-[#F8C8DC] bg-[#FFF9FB] p-4 space-y-3 text-xs">
                    <p className="font-semibold text-[#AD1457]">
                      {copy.paymentMethods.vodafoneCash.instructionTitle}
                    </p>
                    <div className="flex items-center justify-between gap-2 text-[#2B1921]">
                      <span className="text-[#6E5660]">{copy.paymentMethods.vodafoneCash.numberLabel}</span>
                      <span dir="ltr" className="font-semibold tabular-nums select-all">{copy.paymentMethods.vodafoneCash.numberValue}</span>
                    </div>
                    <p className="text-[#5A424C] leading-relaxed">
                      {copy.paymentMethods.vodafoneCash.note}
                    </p>
                    <div>
                      <label htmlFor="checkout-sender-vf" className="block text-xs font-medium text-[#2B1921] mb-1.5">
                        {copy.paymentMethods.vodafoneCash.senderLabel} <span className="text-[#C2185B]">*</span>
                      </label>
                      <input
                        ref={senderInputRef}
                        id="checkout-sender-vf"
                        type="tel"
                        inputMode="tel"
                        dir="ltr"
                        required
                        aria-invalid={senderError}
                        aria-describedby={senderError ? 'checkout-sender-error' : undefined}
                        value={senderAccount}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setSenderAccount(nextVal);
                          if (senderError && normalizeAndValidateEgyptMobile(nextVal)) {
                            setSenderError(false);
                            setFormError('');
                          } else if (formError && !senderError) {
                            setFormError('');
                          }
                        }}
                        placeholder={copy.paymentMethods.vodafoneCash.senderPlaceholder}
                        className={`w-full h-11 px-3 rounded-xl border text-sm text-[#2B1921] placeholder:text-[#9A818B] focus:outline-none bg-white transition-colors ${
                          senderError
                            ? 'border-[#C2185B] ring-2 ring-[#C2185B]/20'
                            : 'border-[#F8C8DC] focus:border-[#C2185B]'
                        } ${isRtl ? 'text-right' : 'text-left'}`}
                      />
                      {senderError && (
                        <p id="checkout-sender-error" className="mt-1.5 text-xs font-medium text-[#C2185B]">
                          {copy.paymentMethods.vodafoneCash.senderError}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer Summary Breakdown + Primary Action */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-[#F8C8DC]/70 bg-[#FFF9FB] px-5 sm:px-6 py-4 space-y-2.5 shrink-0">
            {/* Subtotal */}
            <div className="flex items-center justify-between text-sm text-[#6E5660]">
              <span>{copy.subtotal}</span>
              <span className="font-medium text-[#2B1921] tabular-nums">
                {formatPrice(subtotal, lang)}
              </span>
            </div>

            {/* Delivery Fee */}
            <div className="flex items-center justify-between text-sm text-[#6E5660]">
              <span>
                {copy.deliveryFeeLabel}
                {selectedAreaObj ? ` (${selectedAreaObj.label[lang]})` : ''}
              </span>
              <span className="font-medium text-[#2B1921] tabular-nums">
                {selectedAreaObj ? formatPrice(deliveryFee, lang) : copy.deliveryFeePending}
              </span>
            </div>

            {/* Final Total */}
            <div className="pt-2.5 border-t border-[#F8C8DC]/60 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2B1921]">{copy.totalLabel}</span>
              <span className="text-lg font-semibold text-[#AD1457] tabular-nums">
                {formatPrice(total, lang)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-1 w-full h-12 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#AD1457] transition-colors cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
              >
                {copy.proceedToCheckout}
              </button>
            ) : (
              <button
                type="submit"
                form="flora-checkout-form"
                disabled={isSending}
                className="mt-1 w-full h-12 rounded-full bg-[#C2185B] text-white text-sm font-semibold hover:bg-[#AD1457] transition-colors cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] focus-visible:ring-offset-2"
              >
                {isSending ? copy.sendingOrder : copy.confirmOrder(formatPrice(total, lang))}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
