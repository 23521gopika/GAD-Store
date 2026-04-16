import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

// Cart Component
// Simple add/remove with quantity control

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
  onCheckoutSuccess: () => void;
}

const Cart = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutSuccess,
}: CartProps) => {
  const [isCheckout, setIsCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi'>('cod');
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    upiId: '',
  });

  useEffect(() => {
    if (!isOpen) {
      setIsCheckout(false);
    }
  }, [isOpen]);

  // Calculate total
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateCheckout = () => {
    if (!form.fullName.trim()) return 'Please enter full name';
    if (!form.phone.trim()) return 'Please enter phone number';
    if (!form.addressLine1.trim()) return 'Please enter address';
    if (!form.city.trim()) return 'Please enter city';
    if (!form.state.trim()) return 'Please enter state';
    if (!form.pincode.trim()) return 'Please enter pincode';
    if (paymentMethod === 'upi' && !form.upiId.trim()) return 'Please enter UPI ID';
    return null;
  };

  const handlePlaceOrder = () => {
    const validationError = validateCheckout();
    if (validationError) {
      window.alert(validationError);
      return;
    }

    window.alert(
      `Order placed successfully!\nPayment: ${paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI'}\nTotal: ₹${total}`
    );
    onCheckoutSuccess();
    setIsCheckout(false);
    setPaymentMethod('cod');
    setForm({
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      upiId: '',
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Cart Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card shadow-hover z-50 animate-slide-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-lg">
              Your Cart ({itemCount})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/50 mb-4" />
              <p className="text-lg font-semibold text-muted-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some cute items! 🛍️
              </p>
            </div>
          ) : isCheckout ? (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg">Checkout Details</h3>

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleInputChange}
                placeholder="Full Name"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleInputChange}
                placeholder="Phone Number"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
              <textarea
                name="addressLine1"
                value={form.addressLine1}
                onChange={handleInputChange}
                placeholder="Address Line 1"
                rows={2}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
              <input
                name="addressLine2"
                value={form.addressLine2}
                onChange={handleInputChange}
                placeholder="Address Line 2 (Optional)"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  name="city"
                  value={form.city}
                  onChange={handleInputChange}
                  placeholder="City"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                />
                <input
                  name="state"
                  value={form.state}
                  onChange={handleInputChange}
                  placeholder="State"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                />
              </div>

              <input
                name="pincode"
                value={form.pincode}
                onChange={handleInputChange}
                placeholder="Pincode"
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />

              <div className="rounded-xl border border-border p-3">
                <p className="mb-2 font-semibold">Payment Method</p>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  Cash on Delivery (COD)
                </label>
                <label className="mt-2 flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  UPI
                </label>

                {paymentMethod === 'upi' && (
                  <input
                    name="upiId"
                    value={form.upiId}
                    onChange={handleInputChange}
                    placeholder="Enter UPI ID (example@upi)"
                    className="mt-3 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-muted rounded-xl animate-scale-in"
                >
                  {/* Item Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/placeholder.svg';
                    }}
                  />

                  {/* Item Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-primary font-bold">₹{item.price}</p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1 rounded-md bg-card hover:bg-accent disabled:opacity-50 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-md bg-card hover:bg-accent transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 h-fit rounded-full hover:bg-destructive/10 text-destructive transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Total */}
        {items.length > 0 && (
          <div className="p-4 border-t border-border bg-muted/50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-muted-foreground">Total</span>
              <span className="text-2xl font-bold text-primary">₹{total}</span>
            </div>
            {isCheckout ? (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="w-1/2"
                  onClick={() => setIsCheckout(false)}
                >
                  Back
                </Button>
                <Button
                  className="w-1/2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </Button>
              </div>
            ) : (
              <Button
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl py-6 text-lg"
                onClick={() => setIsCheckout(true)}
              >
                Checkout 🎉
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
