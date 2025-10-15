import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../config/api';
import './OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data);
    } catch (err) {
      setError('Order not found');
      console.error('Error fetching order:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="loading">Loading order details...</div>;
  }

  if (error || !order) {
    return (
      <div className="error-container">
        <div className="error-message">{error || 'Order not found'}</div>
        <button onClick={() => navigate('/orders')} className="btn btn-primary">
          Back to Orders
        </button>
      </div>
    );
  }

  return (
    <div className="order-detail-page">
      <button onClick={() => navigate('/orders')} className="btn-back">
        ← Back to Orders
      </button>

      <div className="order-detail-card">
        <div className="order-detail-header">
          <div>
            <h1>Order #{order.id}</h1>
            <p className="order-date">
              Placed on {new Date(order.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
          <span className={`order-status ${getStatusBadgeClass(order.status)}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>

        <div className="order-detail-content">
          <div className="order-section">
            <h2>Order Items</h2>
            <div className="order-items-list">
              {order.items && order.items.map((item, index) => (
                <div key={index} className="order-detail-item">
                  <img src={item.image_url} alt={item.name} />
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <p className="item-quantity">Quantity: {item.quantity}</p>
                    <p className="item-unit-price">
                      ${parseFloat(item.price).toFixed(2)} each
                    </p>
                  </div>
                  <div className="item-total">
                    ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-section">
            <h2>Shipping Address</h2>
            <div className="shipping-info">
              <p>{order.shipping_address}</p>
            </div>
          </div>

          <div className="order-section">
            <h2>Order Summary</h2>
            <div className="order-summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${parseFloat(order.total_amount).toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>${parseFloat(order.total_amount).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;

