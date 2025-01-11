import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'; 
import Button from '../../ui/Button';
import EmptyCart from '../cart/EmptyCart';
import { formatCurrency } from '../../utils/helpers';
import { clearCart, getTotalCartPrice } from '../../store/cartSlice';
import { createOrder } from '../../store/order/orderSlice';
import { fetchAddress } from '../../store/user/userSlice';
import { isValidPhone } from '../../validation/isValidPhone';

const CreateOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const {
    username,
    status: addressStatus,
    address,
    position,
    error: errorAddress,
  } = useSelector((state) => state.user);
  const isLoadingAddress = addressStatus === 'loading';
  const [formData, setFormData] = useState({
    customer: username || '' ,
    phone: '',
    address: address || '' ,
    priority: false,
  });
  const { error, loading } = useSelector((state) => state.myOrder);
  const cart = useSelector(state  => state.cart.cart);
  const totalCartPrice = useSelector(getTotalCartPrice);
  const priorityPrice = formData.priority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;


  //handle Change Inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  //handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const order = {
      ...formData,
      cart,
      priority: formData.priority,
    };

    // Validation
    if (!isValidPhone(order.phone)) {
      setErrors((prev) => ({
        ...prev,
        phone: 'Please provide a correct phone number. We might need it to contact you.',
      }));
      return;
    }

    dispatch(createOrder(order))
    .unwrap()
    .then((newOrder) => {
      dispatch(clearCart());
      navigate(`/order/${newOrder.id}`);
      
      setFormData({ customer: '', phone: '', address: '', priority: false });
    })
    .catch((error) => {
      console.log(error);
    });
  };

  //handle Get Position
  const handleGetPosition = async (e) => {
    e.preventDefault();
    try {
      const fetchedAddress = await dispatch(fetchAddress()).unwrap();
      const address = fetchedAddress.address || ''; 
      setFormData((prev) => ({
        ...prev,
        address, 
      }));
    } catch (error) {
      console.log(error);
    }
  };

  if (!cart.length) return <EmptyCart />;

  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">Ready to order? Let's go!</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input
            className="input grow"
            type="text"
            name="customer"
            value={formData.customer}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="grow">
            <input
              className="input w-full"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            {errors.phone && (
              <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
            <label className="sm:basis-40">Address</label>
            <div className="grow">
              <input
                className="input w-full"
                type="text"
                name="address"
                disabled={isLoadingAddress}
                value={formData.address}
                onChange={handleChange}
                required
              />
              {addressStatus === 'error' && (
                <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
                  {errorAddress}
                </p>
              )}
            </div>

            {!position.latitude && !position.longitude && (
              <span className="absolute right-[3px] top-[3px] z-50 md:right-[5px] md:top-[5px]">
                <Button
                  disabled={isLoadingAddress}
                  type="small"
                  onClick={handleGetPosition}
                >
                  Get position
                </Button>
              </span>
            )}
        </div>

        <div className="mb-12 flex items-center gap-5">
          <input
            className="h-6 w-6 accent-yellow-400 focus:outline-none focus:ring focus:ring-yellow-400 focus:ring-offset-2"
            type="checkbox"
            name="priority"
            id="priority"
            checked={formData.priority}
            onChange={handleChange}
          />
          <label htmlFor="priority" className="font-medium">
            Want to give your order priority?
          </label>
        </div>

        {error && (
          <p className="mt-2 rounded-md bg-red-100 p-2 text-xs text-red-700">
            {error}
          </p>
        )}

        <Button disabled={loading || isLoadingAddress} type="primary">
          {loading ? 'Placing order....' : `Order now from ${formatCurrency(totalPrice)}`}
        </Button>
      </form>
    </div>
  );
}

export default CreateOrder;
