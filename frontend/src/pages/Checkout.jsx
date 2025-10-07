import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { CreditCard, Lock, ArrowLeft, Check } from 'lucide-react'
import toast from 'react-hot-toast'

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [isProcessing, setIsProcessing] = useState(false)
  const [useSameAddress, setUseSameAddress] = useState(true)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm()

  const watchShippingAddress = watch('shippingAddress')

  // Redirect if not authenticated or cart is empty
  if (!isAuthenticated) {
    navigate('/login?redirect=/checkout')
    return null
  }

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  const onSubmit = async (data) => {
    setIsProcessing(true)
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Clear cart after successful order
      clearCart()
      
      toast.success('Order placed successfully!')
      navigate('/orders')
    } catch (error) {
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleSameAddressChange = (checked) => {
    setUseSameAddress(checked)
    if (checked) {
      const shippingData = watch('shippingAddress')
      Object.keys(shippingData || {}).forEach(key => {
        setValue(`billingAddress.${key}`, shippingData[key])
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center text-primary-600 hover:text-primary-800 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Cart
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    {...register('shippingAddress.firstName', { required: 'First name is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="John"
                  />
                  {errors.shippingAddress?.firstName && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.firstName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    {...register('shippingAddress.lastName', { required: 'Last name is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Doe"
                  />
                  {errors.shippingAddress?.lastName && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.lastName.message}</p>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address *
                  </label>
                  <input
                    {...register('shippingAddress.address', { required: 'Address is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="123 Main Street"
                  />
                  {errors.shippingAddress?.address && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.address.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    {...register('shippingAddress.city', { required: 'City is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="New York"
                  />
                  {errors.shippingAddress?.city && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.city.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    State *
                  </label>
                  <input
                    {...register('shippingAddress.state', { required: 'State is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="NY"
                  />
                  {errors.shippingAddress?.state && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.state.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    ZIP Code *
                  </label>
                  <input
                    {...register('shippingAddress.zipCode', { required: 'ZIP code is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="10001"
                  />
                  {errors.shippingAddress?.zipCode && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.zipCode.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Country *
                  </label>
                  <select
                    {...register('shippingAddress.country', { required: 'Country is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">Select Country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                    <option value="GB">United Kingdom</option>
                    <option value="DE">Germany</option>
                    <option value="FR">France</option>
                    <option value="IT">Italy</option>
                    <option value="ES">Spain</option>
                    <option value="XK">Kosovo</option>
                    <option value="AL">Albania</option>
                    <option value="RS">Serbia</option>
                    <option value="MK">North Macedonia</option>
                    <option value="ME">Montenegro</option>
                    <option value="BA">Bosnia and Herzegovina</option>
                  </select>
                  {errors.shippingAddress?.country && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.country.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone *
                  </label>
                  <input
                    {...register('shippingAddress.phone', { required: 'Phone is required' })}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="+1 (555) 123-4567"
                  />
                  {errors.shippingAddress?.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.shippingAddress.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Billing Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Billing Address</h2>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={useSameAddress}
                    onChange={(e) => handleSameAddressChange(e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Same as shipping address</span>
                </label>
              </div>

              {!useSameAddress && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input
                      {...register('billingAddress.firstName', { 
                        required: !useSameAddress ? 'First name is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="John"
                    />
                    {errors.billingAddress?.firstName && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name *
                    </label>
                    <input
                      {...register('billingAddress.lastName', { 
                        required: !useSameAddress ? 'Last name is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="Doe"
                    />
                    {errors.billingAddress?.lastName && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.lastName.message}</p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Address *
                    </label>
                    <input
                      {...register('billingAddress.address', { 
                        required: !useSameAddress ? 'Address is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="123 Main Street"
                    />
                    {errors.billingAddress?.address && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.address.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City *
                    </label>
                    <input
                      {...register('billingAddress.city', { 
                        required: !useSameAddress ? 'City is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="New York"
                    />
                    {errors.billingAddress?.city && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.city.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      State *
                    </label>
                    <input
                      {...register('billingAddress.state', { 
                        required: !useSameAddress ? 'State is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="NY"
                    />
                    {errors.billingAddress?.state && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.state.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      ZIP Code *
                    </label>
                    <input
                      {...register('billingAddress.zipCode', { 
                        required: !useSameAddress ? 'ZIP code is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="10001"
                    />
                    {errors.billingAddress?.zipCode && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.zipCode.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Country *
                    </label>
                    <select
                      {...register('billingAddress.country', { 
                        required: !useSameAddress ? 'Country is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="IT">Italy</option>
                      <option value="ES">Spain</option>
                      <option value="XK">Kosovo</option>
                      <option value="AL">Albania</option>
                      <option value="RS">Serbia</option>
                      <option value="MK">North Macedonia</option>
                      <option value="ME">Montenegro</option>
                      <option value="BA">Bosnia and Herzegovina</option>
                    </select>
                    {errors.billingAddress?.country && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.country.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone *
                    </label>
                    <input
                      {...register('billingAddress.phone', { 
                        required: !useSameAddress ? 'Phone is required' : false 
                      })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.billingAddress?.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.billingAddress.phone.message}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h2>
              <div className="space-y-4">
                <div className="flex items-center p-4 border border-gray-300 rounded-lg">
                  <CreditCard className="h-6 w-6 text-gray-400 mr-3" />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">Credit Card</h3>
                    <p className="text-sm text-gray-500">Pay with your credit or debit card</p>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
                      V
                    </div>
                    <div className="w-8 h-5 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold">
                      M
                    </div>
                    <div className="w-8 h-5 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">
                      A
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number *
                    </label>
                    <input
                      {...register('payment.cardNumber', { required: 'Card number is required' })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="1234 5678 9012 3456"
                    />
                    {errors.payment?.cardNumber && (
                      <p className="text-red-500 text-sm mt-1">{errors.payment.cardNumber.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cardholder Name *
                    </label>
                    <input
                      {...register('payment.cardholderName', { required: 'Cardholder name is required' })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="John Doe"
                    />
                    {errors.payment?.cardholderName && (
                      <p className="text-red-500 text-sm mt-1">{errors.payment.cardholderName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Expiry Date *
                    </label>
                    <input
                      {...register('payment.expiryDate', { required: 'Expiry date is required' })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="MM/YY"
                    />
                    {errors.payment?.expiryDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.payment.expiryDate.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      CVV *
                    </label>
                    <input
                      {...register('payment.cvv', { required: 'CVV is required' })}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      placeholder="123"
                    />
                    {errors.payment?.cvv && (
                      <p className="text-red-500 text-sm mt-1">{errors.payment.cvv.message}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

              {/* Order Items */}
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <img
                      src={item.images?.[0]?.url || '/placeholder-product.jpg'}
                      alt={item.name}
                      className="h-12 w-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">$0.00</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-semibold text-gray-900">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn btn-primary btn-lg flex items-center justify-center mb-4 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="h-5 w-5 mr-2" />
                    Place Order
                  </>
                )}
              </button>

              {/* Security Badge */}
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
                  <Lock className="h-4 w-4" />
                  <span>Secure checkout with SSL encryption</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Checkout
