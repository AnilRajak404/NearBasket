import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const UserCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchingRoles, setFetchingRoles] = useState(false);
  const [roles, setRoles] = useState([]);
  
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNo: '',
    address: '',
    city: '',
    zipCode: '',
    role: '',
  });

  const getRoles = async () => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      setFetchingRoles(true);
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
      setFetchingRoles(false);
    }
  };

  useEffect(() => {
    getRoles();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!userData.firstName || !userData.lastName || !userData.email || !userData.password || !userData.role) {
      toast.error('Please fill in all required fields');
      return;
    }

    const accessToken = localStorage.getItem('accessToken');
    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:8000/api/v1/user/admin-create',
        userData,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );

      if (res.data.success) {
        toast.success(res.data.message || 'User created successfully');
        navigate('/dashboard/users');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pl-[350px] py-20 pr-20 mx-auto px-10 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard/users')}
          className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 cursor-pointer rounded-lg px-3 py-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Users
        </Button>
      </div>

      <Card className="w-full max-w-2xl mx-auto shadow-md border-gray-150 rounded-2xl bg-white">
        <CardHeader className="pb-6 border-b border-gray-100">
          <CardTitle className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Create New User
          </CardTitle>
          <CardDescription className="text-gray-500">
            Fill in the details to register a new user in the system.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={submitHandler} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="firstName" className="font-semibold text-gray-700">First Name *</Label>
                <Input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={userData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="lastName" className="font-semibold text-gray-700">Last Name *</Label>
                <Input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={userData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="email" className="font-semibold text-gray-700">Email *</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={userData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password" className="font-semibold text-gray-700">Password *</Label>
                <Input
                  type="password"
                  id="password"
                  name="password"
                  value={userData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="phoneNo" className="font-semibold text-gray-700">Phone Number</Label>
                <Input
                  type="text"
                  id="phoneNo"
                  name="phoneNo"
                  value={userData.phoneNo}
                  onChange={handleChange}
                  placeholder="+1 234 567 890"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="address" className="font-semibold text-gray-700">Address</Label>
                <Input
                  type="text"
                  id="address"
                  name="address"
                  value={userData.address}
                  onChange={handleChange}
                  placeholder="123 Main St"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="city" className="font-semibold text-gray-700">City</Label>
                <Input
                  type="text"
                  id="city"
                  name="city"
                  value={userData.city}
                  onChange={handleChange}
                  placeholder="New York"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="zipCode" className="font-semibold text-gray-700">Zip Code</Label>
                <Input
                  type="text"
                  id="zipCode"
                  name="zipCode"
                  value={userData.zipCode}
                  onChange={handleChange}
                  placeholder="10001"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role" className="font-semibold text-gray-700">Role *</Label>
                {fetchingRoles ? (
                  <div className="flex items-center gap-2 text-sm text-gray-500 py-3">
                    <Loader2 className="w-4 h-4 animate-spin" /> Loading roles...
                  </div>
                ) : (
                  <select
                    id="role"
                    name="role"
                    value={userData.role}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 disabled:cursor-not-allowed disabled:opacity-50"
                    required
                  >
                    <option value="" disabled>Select a role</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                    {roles.filter(r => r.name.toLowerCase() !== 'admin' && r.name.toLowerCase() !== 'user').map((r) => (
                      <option key={r._id} value={r.name.toLowerCase()}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/dashboard/users')}
                className="border-gray-200 rounded-xl py-5 px-6 font-semibold cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-xl py-5 px-6 shadow-md transition duration-200 flex items-center gap-1.5 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Creating...
                  </>
                ) : (
                  'Create User'
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserCreate;
