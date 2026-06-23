import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'
import { PaginationSelect, PaginationFooter } from '@/components/Pagination'


const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const accessToken = localStorage.getItem("accessToken");

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(`http://localhost:8000/api/v1/orders/all`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        if (data.success) setOrders(data.orders);
      } catch (error) {
        console.log("Failed to fetch admin orders:", error);
      }
      finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, [accessToken]);

  const filteredOrders = orders.filter((order) => {
    const term = searchTerm.toLowerCase();
    const userName = order.user ? `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim().toLowerCase() : '';
    const email = order.user?.email?.toLowerCase() || '';
    const orderId = order._id?.toLowerCase() || '';
    const status = order.status?.toLowerCase() || '';
    return userName.includes(term) || email.includes(term) || orderId.includes(term) || status.includes(term);
  });

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return <div className='pl-[350px] text-center py-20 text-gray-500'> Loading orders...</div>;
  }

  return (
    <div className='pl-[350px] pr-10 py-20 mx-auto px-4 bg-gray-50 min-h-screen'>
      <div className="mb-6">
        <h2 className='text-3xl font-extrabold text-gray-900 tracking-tight'>Order Management</h2>
        <p className="text-gray-500 mt-1 text-sm">View and manage all customer orders</p>
      </div>

      {/* Controls bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 gap-4">
        <PaginationSelect
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={(val) => { setItemsPerPage(val); setCurrentPage(1); }}
        />
        <div className="flex relative w-full sm:w-[350px]">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 border-gray-200 focus:border-pink-500 rounded-xl bg-white"
            placeholder="Search orders..."
          />
        </div>
      </div>

      {
        filteredOrders.length === 0 ? (
          <div className="text-center py-20 text-gray-500 bg-white rounded-xl border">No orders found</div>
        ) : (
          <div className='overflow-hidden rounded-2xl border border-gray-200 shadow-sm bg-white'>
            <table className='w-full text-left text-sm'>
              <thead className='bg-gray-100/75 text-gray-700 border-b border-gray-100'>
                <tr>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>#</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>Order ID</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>User</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>Products</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>Amount</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>Status</th>
                  <th className='px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs'>Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paginatedOrders.map((order, idx) => (
                  <tr key={order._id} className='hover:bg-pink-50/40 transition-colors'>
                    <td className='px-4 py-3 text-gray-500 font-medium'>{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                    <td className='px-4 py-3 text-gray-600 font-mono text-xs'>{order._id}</td>
                    <td className='px-4 py-3'>
                      <div className="font-medium text-gray-900">
                        {order.user ? `${order.user.firstName || ""} ${order.user.lastName || ""}`.trim() : "Unknown"}
                      </div>
                      <span className="text-gray-500 text-xs">{order.user?.email || "N/A"}</span>
                    </td>
                    <td className='px-4 py-3'>
                      {order.products.map((p, pidx) => (
                        <div key={pidx} className='text-sm text-gray-700'>
                          {p.productName} x {p.quantity}
                        </div>
                      ))}
                    </td>
                    <td className='px-4 py-3 font-semibold text-gray-900'>₹{order.amount.toLocaleString('en-IN')}</td>

                    <td className='px-4 py-3'>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                          order.status?.toLowerCase() === 'paid'
                            ? 'bg-green-100 text-green-700'
                            : order.status?.toLowerCase() === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className='px-4 py-3 text-gray-600'>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td> 
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }

      <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm">
        <PaginationFooter
          currentPage={currentPage}
          totalItems={filteredOrders.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  )
}
export default AdminOrders