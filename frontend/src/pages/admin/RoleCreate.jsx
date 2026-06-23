import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const RoleCreate = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [roleData, setRoleData] = useState({
    name: '',
    description: '',
  });

  const getRoleData = async () => {
    const accessToken = localStorage.getItem('accessToken');
    try {
      setFetching(true);
      const res = await axios.get(`http://localhost:8000/api/v1/role/${id}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success) {
        setRoleData({
          name: res.data.role.name,
          description: res.data.role.description || '',
        });
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to load role details');
      navigate('/dashboard/roles');
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (isEditMode) {
      getRoleData();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRoleData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!roleData.name) {
      toast.error('Role name is required');
      return;
    }

    const accessToken = localStorage.getItem('accessToken');
    try {
      setLoading(true);
      let res;
      if (isEditMode) {
        res = await axios.put(
          `http://localhost:8000/api/v1/role/update/${id}`,
          roleData,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
      } else {
        res = await axios.post(
          'http://localhost:8000/api/v1/role/create',
          roleData,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
          }
        );
      }

      if (res.data.success) {
        toast.success(res.data.message || `Role ${isEditMode ? 'updated' : 'created'} successfully`);
        navigate('/dashboard/roles');
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} role`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pl-[350px] py-20 pr-20 mx-auto px-10 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard/roles')}
          className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 cursor-pointer rounded-lg px-3 py-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Roles
        </Button>
      </div>

      <Card className="w-full max-w-xl mx-auto shadow-md border-gray-150 rounded-2xl bg-white">
        <CardHeader className="pb-6 border-b border-gray-100">
          <CardTitle className="text-2xl font-extrabold text-gray-900 tracking-tight">
            {isEditMode ? 'Edit Role' : 'Create Role'}
          </CardTitle>
          <CardDescription className="text-gray-500">
            {isEditMode
              ? 'Update the name and description of this security role'
              : 'Enter a name and description to create a new security role'}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {fetching ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-pink-600" />
            </div>
          ) : (
            <form onSubmit={submitHandler} className="flex flex-col gap-5">
              <div className="grid gap-2">
                <Label htmlFor="name" className="font-semibold text-gray-700">Role Name</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={roleData.name}
                  onChange={handleChange}
                  placeholder="Ex: Manager"
                  className="py-5 border-gray-200 focus:border-pink-500 rounded-xl"
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description" className="font-semibold text-gray-700">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={roleData.description}
                  onChange={handleChange}
                  placeholder="Describe the permissions or scope of this role..."
                  className="border-gray-200 focus:border-pink-500 rounded-xl min-h-[120px]"
                />
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/dashboard/roles')}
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
                      <Loader2 className="w-4 h-4 animate-spin" /> Saving...
                    </>
                  ) : isEditMode ? (
                    'Update Role'
                  ) : (
                    'Create Role'
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default RoleCreate;
