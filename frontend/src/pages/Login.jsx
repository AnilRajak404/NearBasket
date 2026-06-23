/**
 * Login.jsx
 *
 * This page provides a login form for existing users. It handles email
 * and password input, toggles password visibility, and submits credentials to
 * the backend. Upon successful authentication it stores the JWT token,
 * updates the Redux user slice, and redirects to the home page.
 */
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EyeOff, Eye, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { setUser } from '@/redux/userSlice'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const submitHandler = async (e) => {
    e.preventDefault()
    console.log(formData);
    try{
      setLoading(true)
       const res = await axios.post(`http://localhost:8000/api/v1/user/login`, formData,{
        headers:{
          "Content-Type":"application/json"
        }
       })
       if(res.data.success){
        if (res.data.user.role === 'admin') {
          navigate('/dashboard/sales')
        } else {
          navigate('/')
        }
        dispatch(setUser(res.data.user))
        localStorage.setItem("accessToken", res.data.accessToken)
        toast.success(res.data.message)
       }
    }
    catch (error){
      console.log(error);
      toast.error(error.response.data.message)

    }  

    finally{
      setLoading(false)
    }
  }
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-pink-100'>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create  your account</CardTitle>
          <CardDescription>
            Enter given details to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="m@example.com"
                required
                value={formData.email} onChange={handleChange}

              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <div className='relative'>
                <Input
                  id="password"
                  name="password"
                  placeholder="Enter a pasword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password} onChange={handleChange}

                />
                {
                  showPassword ? <EyeOff onClick={() => setShowPassword(false)} className='w-5 h-5 text-gray-700 absolute  right-5 bottom-2' /> : <Eye onClick={() => setShowPassword(true)} className='w-5 h-5 text-gray-700 absolute  right-5 bottom-2' />
                }
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button onClick={submitHandler} type="submit" className="w-full cursor-pointer bg-pink-600 hover:bg-pink-500" >
           {loading? <><Loader2 className='h-4 w-4 animate-spin mr-2' />Please Wait</>: 'Login'} 
          </Button>
          <p className='text-gray-700 text-sm'> Don't  have an account? <Link to={'/signup'} className='hover:underline cursor-pointer text-pink-800'>SignUp</Link></p>
        </CardFooter>
      </Card>

    </div>
  )
}

export default Login
