import React, { useEffect, useState } from 'react';
import axios from 'axios';
import OrderCard from '@/components/OrderCard';
import { useParams } from 'react-router-dom';

// Component to display orders for a specific user (admin view)
const ShowUserOrders = () => {
  const { userId } = useParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserOrders = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken');
      const res = await axios.get(
        `${import.meta.env.VITE_URL}/api/v1/orders/user-order/${userId}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (res.data.success) {
        setOrders(res.data.orders);
      } else {
        console.error('Failed to fetch user orders:', res.data.message);
      }
    } catch (error) {
      console.error('Error fetching user orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) fetchUserOrders();
  }, [userId]);

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center py-20 text-xl font-medium text-gray-600">
          Loading user orders...
        </div>
      ) : (
        <OrderCard userOrder={orders} />
      )}
    </>
  );
};

export default ShowUserOrders;