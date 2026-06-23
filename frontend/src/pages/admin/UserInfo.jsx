import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import axios from "axios";

import { toast } from "sonner";

import { useDispatch, useSelector } from "react-redux";

import { setUser } from "@/redux/userSlice";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Card, CardContent } from "@/components/ui/card";

import { ArrowLeft, Loader2 } from "lucide-react";

import userLogo from "../../assets/user.png";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const UserInfo = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const params = useParams();

  const userId = params.id;

  const { user } = useSelector((store) => store.user);

  const [updateUser, setUpdateUser] = useState(null);

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [fetchingRoles, setFetchingRoles] = useState(false);
  const [roles, setRoles] = useState([]);

  const getRoles = async () => {
    const accessToken = localStorage.getItem("accessToken");
    try {
      setFetchingRoles(true);
      const res = await axios.get("http://localhost:8000/api/v1/role/all", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success) {
        setRoles(res.data.roles);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setFetchingRoles(false);
    }
  };

  // ================= INPUT CHANGE =================

  const handleChange = (e) => {
    setUpdateUser({
      ...updateUser,
      [e.target.name]: e.target.value,
    });
  };

  // ================= FILE CHANGE =================

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    setFile(selectedFile);

    setUpdateUser({
      ...updateUser,
      profilePic: URL.createObjectURL(selectedFile),
    });
  };

  // ================= UPDATE USER =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const accessToken = localStorage.getItem("accessToken");

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("firstName", updateUser.firstName);

      formData.append("lastName", updateUser.lastName);

      formData.append("email", updateUser.email);

      formData.append("phoneNo", updateUser.phoneNo);

      formData.append("address", updateUser.address);

      formData.append("city", updateUser.city);

      formData.append("zipCode", updateUser.zipCode);

      formData.append("role", updateUser.role);

      if (file) {
        formData.append("file", file);
      }

      const res = await axios.put(
        `http://localhost:8000/api/v1/user/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);

        dispatch(setUser(res.data.user));
      }
    } catch (error) {
      console.log(error);

      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // ================= GET USER =================

  const getUserDetails = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8000/api/v1/user/get-user/${userId}`,
      );

      if (res.data.success) {
        setUpdateUser(res.data.user);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUserDetails();
    getRoles();
  }, []);

  return (
    <div className="pl-[320px] py-10 pr-10 min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto">
        {/* TOP */}

        <div className="flex items-center gap-4  mt-6 mb-8">
          <Button
            onClick={() => navigate(-1)}
            className="bg-black hover:bg-gray-800"
          >
            <ArrowLeft />
          </Button>

          <h1 className="text-3xl font-bold text-gray-800">Update Profile</h1>
        </div>

        {/* CARD */}

        <Card className="shadow-xl border-0 rounded-2xl overflow-hidden bg-white">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* LEFT IMAGE */}

              <div className="flex flex-col items-center">
                <img
                  src={updateUser?.profilePic || userLogo}
                  alt="profile"
                  className="w-40 h-40 rounded-full object-cover border-4 border-pink-500 shadow-lg"
                />

                <Label className="cursor-pointer bg-pink-600 hover:bg-pink-700 transition text-white px-6 py-2 rounded-lg mt-5">
                  Change Picture
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </Label>
              </div>

              {/* RIGHT FORM */}

              <div className="md:col-span-2">
                <form
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  {/* FIRST NAME */}

                  <div>
                    <Label>First Name</Label>

                    <Input
                      name="firstName"
                      value={updateUser?.firstName || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* LAST NAME */}

                  <div>
                    <Label>Last Name</Label>

                    <Input
                      name="lastName"
                      value={updateUser?.lastName || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* EMAIL */}

                  <div className="md:col-span-2">
                    <Label>Email</Label>

                    <Input value={updateUser?.email || ""} disabled />
                  </div>

                  {/* PHONE */}

                  <div>
                    <Label>Phone Number</Label>

                    <Input
                      name="phoneNo"
                      value={updateUser?.phoneNo || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* ZIP CODE */}

                  <div>
                    <Label>Zip Code</Label>

                    <Input
                      name="zipCode"
                      value={updateUser?.zipCode || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* ADDRESS */}

                  <div className="md:col-span-2">
                    <Label>Address</Label>

                    <Input
                      name="address"
                      value={updateUser?.address || ""}
                      onChange={handleChange}
                    />
                  </div>

                  {/* CITY */}

                  <div className="md:col-span-2">
                    <Label>City</Label>

                    <Input
                      name="city"
                      value={updateUser?.city || ""}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label className="text-sm font-medium mb-2 block">Role</Label>
                    {fetchingRoles ? (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Loader2 className="w-4 h-4 animate-spin" /> Loading roles...
                      </div>
                    ) : (
                      <select
                        name="role"
                        value={updateUser?.role || "user"}
                        onChange={(e) =>
                          setUpdateUser((prev) => ({
                            ...prev,
                            role: e.target.value,
                          }))
                        }
                        className="flex w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                      >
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

                  {/* BUTTON */}

                  <div className="md:col-span-2 mt-4">
                    <Button
                      type="submit"
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white h-12 text-lg"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                          Please Wait...
                        </>
                      ) : (
                        "Update Profile"
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserInfo;
