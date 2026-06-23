/**
 * MyOrder.jsx
 *
 * This page fetches and displays the logged‑in user's order history.
 * It calls the `/api/v1/orders/myorder` endpoint and renders the results
 * using the `OrderCard` component.
 */
import React from 'react'
import axios from 'axios';
import { useEffect, useState } from 'react';
import OrderCard from '@/components/OrderCard';
import {useNavigate} from "react-router-dom";

export const MyOrder = () => {
    const [userOrder, setUserOrder] = useState([]);
    const navigate = useNavigate();
    const getUserOrders = async () => {
        const accessToken = localStorage.getItem("accessToken");
        const res = await axios.get(`${import.meta.env.VITE_URL}/api/v1/orders/myorder`, {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            }
        })

        if (res.data.success) {
            setUserOrder(res.data.orders);
        }
    }

    useEffect(() => {
        getUserOrders();
    }, [])

    return (
     <>
       < OrderCard userOrder={userOrder} />
     </>
    )
}
