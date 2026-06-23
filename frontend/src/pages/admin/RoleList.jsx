import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Edit, Trash2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { PaginationSelect, PaginationFooter } from '@/components/Pagination';

const RoleList = () => {
  const [roles, setRoles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const getRoles = async () => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:8000/api/v1/role/all', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success) {
        setRoles(res.data.roles);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const deleteHandler = async (roleId) => {
    if (!window.confirm('Are you sure you want to delete this role?')) return;
    const accessToken = localStorage.getItem('accessToken');
    try {
      const res = await axios.delete(`http://localhost:8000/api/v1/role/delete/${roleId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success) {
        toast.success(res.data.message || 'Role deleted successfully');
        setRoles((prev) => prev.filter((r) => r._id !== roleId));
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to delete role');
    }
  };

  useEffect(() => {
    getRoles();
  }, []);

  const filteredRoles = roles.filter((role) => {
    const name = role?.name || '';
    const desc = role?.description || '';
    const term = searchTerm.toLowerCase();
    return name.toLowerCase().includes(term) || desc.toLowerCase().includes(term);
  });

  const paginatedRoles = filteredRoles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="pl-[350px] py-20 mx-auto px-10 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Role Management</h1>
          <p className="text-gray-500 mt-1 text-sm">Define and manage security roles for the platform</p>
        </div>
        <Button
          onClick={() => navigate('/dashboard/roles/create')}
          className="bg-pink-600 hover:bg-pink-700 text-white font-semibold transition duration-200 shadow-md flex items-center gap-2 cursor-pointer py-5 px-5 rounded-xl"
        >
          <Plus className="w-5 h-5" /> Create Role
        </Button>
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
            placeholder="Search roles..."
          />
        </div>
      </div>

      {/* Roles table */}
      <div className="overflow-hidden rounded-2xl border border-gray-150 shadow-sm bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100/75 text-gray-700 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider text-xs">#</th>
              <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider text-xs">Role Name</th>
              <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider text-xs">Description</th>
              <th className="px-6 py-4 text-left font-semibold uppercase tracking-wider text-xs">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                  Loading roles...
                </td>
              </tr>
            ) : filteredRoles.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                  No roles found.
                </td>
              </tr>
            ) : (
              paginatedRoles.map((role, idx) => (
                <tr key={role._id} className="hover:bg-pink-50/40 transition-colors">
                  <td className="px-6 py-4 text-gray-500 font-medium">{(currentPage - 1) * itemsPerPage + idx + 1}</td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-900 text-base">{role.name}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm max-w-xs truncate">
                    {role.description || 'No description provided.'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/dashboard/roles/edit/${role._id}`)}
                        className="border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 rounded-lg py-4 cursor-pointer"
                      >
                        <Edit className="w-4 h-4 text-blue-500" /> Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteHandler(role._id)}
                        className="border-gray-200 text-gray-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 flex items-center gap-1.5 rounded-lg py-4 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" /> Delete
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
          totalItems={filteredRoles.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default RoleList;
