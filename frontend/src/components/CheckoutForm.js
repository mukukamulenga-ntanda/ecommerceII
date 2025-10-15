import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import api from '../config/api';
import './CheckoutForm.css';

const CheckoutForm = ({ orderId }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setMessage('');

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/orders`,
      },
      redirect: 'if_required',
    });

    if (error) {
      setMessage(error.message);
      setIsLoading(false);
    } else {
      // Payment succeeded
      try {
        await api.post(`/orders/${orderId}/confirm`);
        navigate('/orders', { state: { message: 'Order placed successfully!' } });
      } catch (err) {
        setMessage('Payment succeeded but order confirmation failed. Please contact support.');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="checkout-form-container">
      <form onSubmit={handleSubmit} className="payment-form">
        <PaymentElement />
        
        {message && <div className="payment-message">{message}</div>}
        
        <button
          type="submit"
          disabled={isLoading || !stripe || !elements}
          className="btn btn-primary btn-block payment-button"
        >
          {isLoading ? 'Processing...' : 'Pay Now'}
        </button>

        <p className="payment-notice">
          🔒 Your payment information is secure and encrypted
        </p>
      </form>
    </div>
  );
};

export default CheckoutForm;

