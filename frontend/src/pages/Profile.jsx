import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import userLogo from "../assets/user.png";
import { MyOrder } from "./MyOrder";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { setUser } from "@/redux/userSlice";
import { Loader2 } from "lucide-react";

const Profile = () => {
  const { user } = useSelector((store) => store.user);
  const params = useParams();
  const userId = params.userId;
  const [loading, setLoading] = useState(false)

  const [updateUser, setUpdateUser] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phoneNo: user?.phoneNo || "",
    address: user?.address || "",
    city: user?.city || "",
    zipCode: user?.zipCode || "",
    role: user?.role || "",
    profilePic: user?.profilePic || "",
  });

  const dispatch = useDispatch();
  const [file, setFile] = useState(null);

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

  // ================= UPDATE PROFILE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const accessToken = localStorage.getItem("accessToken");

    try {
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
      setLoading(true)
      const res = await axios.put(
        `http://localhost:8000/api/v1/user/update/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            // "Content-Type": "multipart/form-data",
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile");
    }

    finally{
      setLoading(false)
    }
  };



  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      <Tabs defaultValue="profile" className="max-w-5xl mx-auto">
        {/* TAB BUTTONS */}
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="password">Orders</TabsTrigger>
        </TabsList>

        {/* ================= PROFILE TAB ================= */}
        <TabsContent value="profile">
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Update Profile</CardTitle>
            </CardHeader>

            <CardContent>
              {/* PROFILE IMAGE */}
              <div className="flex flex-col items-center gap-4 mb-6">
                <img
                  src={updateUser.profilePic || userLogo}
                  alt="profile"
                  className="w-32 h-32 rounded-full object-cover"
                />

                <Label className="cursor-pointer bg-pink-600 text-white px-4 py-2 rounded-lg">
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </Label>
              </div>

              {/* FORM */}
              <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                <div>
                  <Label>First Name</Label>
                  <Input
                    name="firstName"
                    value={updateUser.firstName}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label>Last Name</Label>
                  <Input
                    name="lastName"
                    value={updateUser.lastName}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label>Email</Label>
                  <Input value={updateUser.email} disabled />
                </div>

                <div>
                  <Label>Phone Number</Label>
                  <Input
                    name="phoneNo"
                    value={updateUser.phoneNo}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label>Address</Label>
                  <Input
                    name="address"
                    value={updateUser.address}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label>City</Label>
                  <Input
                    name="city"
                    value={updateUser.city}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <Label>Zip Code</Label>
                  <Input
                    name="zipCode"
                    value={updateUser.zipCode}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-span-2">
                  <Button  type="submit" className="w-full mt-4">
                     {loading? <><Loader2 className='h-4 w-4 animate-spin mr-2' />Please Wait</>: 'Update Profile'}  
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= PASSWORD TAB ================= */}
        <TabsContent value="password">
          
            <CardContent className="space-y-4">
              <MyOrder />
            </CardContent>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;
