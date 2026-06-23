import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

const OrderCard = ({ userOrder }) => {
    const navigate = useNavigate();
    return (
        <div className='flex flex-col gap-4 p-6 md:p-10 max-w-4xl mx-auto'>
            <div className='flex items-center gap-4 mb-6 mt-6'>
                <Button onClick={() => navigate(-1)} className='flex items-center'>
                    <ArrowLeft className='mr-1' /> Back
                </Button>
                <h1 className='text-2xl  font-bold'>My Orders</h1>
            </div>

            {
                userOrder?.length === 0 ? (
                    <p className='text-gray-800 text-xl'>No Orders found for this user</p>
                ) : (
                    <div className='space-y-6 w-full'>
                        {
                            userOrder?.map((order) => (
                                <div key={order._id} className='shadow-lg rounded-2xl p-5 border border-gray-200'>
                                    {/* order hrader */}
                                    <div className='flex items-center justify-between gap-4 mb-4'>
                                        <h2 className='text-lg font-semibold'>Order ID: <span className='text-gray-600'>{order._id}</span></h2>
                                        <p className='text-sm text-gray-500'>
                                            Amount: <span className='font-bold'>{order.currency} {order.amount.toFixed(2)}</span>
                                        </p>
                                    </div>

                                    {/* user info */}

                                    <div className='flex justify-between items-center'>
                                        <div>
                                            <p className='text-sm text-gray-700'>
                                                <span className='font-medium'>User Name: </span>
                                                {order?.user?.firstName || "Unknown"} {order?.user?.lastName || ""}
                                            </p>
                                            <p className='text-sm font-medium text-gray-500'>
                                                Email: {order?.user?.email || "N/A"}
                                            </p>
                                        </div>
                                        <span className={`${order.status === "Paid" ? "bg-green-500" : order.status === "Failed" ? "bg-red-500" : "bg-orange-500"} text-white px-2 py-1 rounded-lg text-sm font-medium`}>
                                            {order.status}
                                        </span>
                                    </div>

                                    {/* products */}

                                    <div>
                                        <h3 className='font-medium mb-2 '> Products : </h3>
                                        <ul className='space-y-2'>
                                            {
                                                order.products.map((product, index) => (
                                                    <li key={index} className='flex flex-col md:flex-row justify-between items-center bg-gray-50 p-3 rounded-lg'>
                                                        <img
                                                            onClick={() => navigate(`/products/${product.productId?._id}`)}
                                                            className='w-16 h-16 object-cover cursor-pointer mr-2'
                                                            src={product.productId?.productImg?.[0]?.url}
                                                            alt={product.productId?.productName || 'Product'}
                                                        />
                                                        <div className='flex-1'>
                                                            <p className='font-medium truncate' title={product.productId?.productName}>
                                                                {product.productId?.productName?.length > 50
                                                                    ? product.productId.productName.slice(0, 50) + '…'
                                                                    : product.productId?.productName}
                                                            </p>
                                                            <p className='text-sm text-gray-600'>SKU: {product?.productId?._id}</p>
                                                        </div>
                                                        <span className='font-medium'>
                                                            ₹{product?.productId?.productPrice} × {product.quantity}
                                                        </span>
                                                    </li>
                                                ))
                                            }

                                        </ul>
                                    </div>
                                </div>
                            ))}
                    </div>
                )}
        </div>
    )
}

export default OrderCard