/**
 * AdminUsers.jsx
 *
 * Admin panel page that lists all registered users in a table format.
 * Admins can search users by name or email, and navigate to a user's
 * edit profile page or view their orders.
 */
import axios from 'axios';
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Eye, Search, Edit, Plus } from 'lucide-react';
import UserLogo from '../../assets/user.png';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { PaginationSelect, PaginationFooter } from "@/components/Pagination";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const navigate = useNavigate();

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const getAllUsers = async () => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      const res = await axios.get('http://localhost:8000/api/v1/user/all-user', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success) {
        setUsers(res.data.users);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    getAllUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const firstName = user?.firstName || '';
    const lastName  = user?.lastName  || '';
    const email     = user?.email     || '';
    const term = searchTerm.toLowerCase();
    return (
      firstName.toLowerCase().includes(term) ||
      lastName.toLowerCase().includes(term)  ||
      email.toLowerCase().includes(term)
    );
  });

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="pl-[350px] py-20 mx-auto px-4 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">User Management</h1>
          <p className="text-gray-500 mt-1 text-sm">View and manage registered users</p>
        </div>
        <Button
          onClick={() => navigate('/dashboard/users/create')}
          className="bg-pink-600 hover:bg-pink-700 text-white font-semibold transition duration-200 shadow-md flex items-center gap-2 cursor-pointer py-5 px-5 rounded-xl animate-fade-in"
        >
          <Plus className="w-5 h-5" /> Create User
        </Button>
      </div>

      {/* Controls Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6 gap-4">
        <PaginationSelect 
          itemsPerPage={itemsPerPage} 
          onItemsPerPageChange={(val) => { setItemsPerPage(val); setCurrentPage(1); }} 
        />
        
        {/* Search bar */}
        <div className="flex relative w-full sm:w-[300px]">
          <Search className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            placeholder="Search users..."
          />
        </div>
      </div>

      {/* Users table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">#</th>
              <th className="px-4 py-3 text-left font-semibold">User</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
              <th className="px-4 py-3 text-left font-semibold">Phone</th>
              <th className="px-4 py-3 text-left font-semibold">Role</th>
              <th className="px-4 py-3 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                  No users found.
                </td>
              </tr>
            ) : (
              paginatedUsers.map((user, idx) => (
                <tr key={user._id} className="hover:bg-pink-50 transition-colors">
                  <td className="px-4 py-3 text-gray-500">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={user?.profilePic || UserLogo}
                        alt=""
                        className="w-9 h-9 rounded-full object-cover border border-pink-400"
                      />
                      <span className="font-medium text-gray-900">
                        {user?.firstName || 'No Name'} {user?.lastName || ''}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{user?.email || '—'}</td>
                  <td className="px-4 py-3 text-gray-600">{user?.phoneNo || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
                      user?.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {user?.role || 'user'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/dashboard/users/${user?._id}`)}
                      >
                        <Edit className="w-4 h-4 mr-1" /> Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/dashboard/user/orders/${user?._id}`)}
                      >
                        <Eye className="w-4 h-4 mr-1" /> Orders
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-gray-200 shadow-sm">
        <PaginationFooter 
          currentPage={currentPage}
          totalItems={filteredUsers.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default AdminUsers;