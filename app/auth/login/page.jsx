"use client";

import React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { LockKeyhole } from "lucide-react";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { login } from "@/store/features/auth-slice";
import { useToast } from "@/hooks/use-toast";
// import { LoginCredentials } from "@/types/types";

export default function LoginPage() {
  const dispatch = useDispatch();
  const [ email, setEmail ] = useState("");
  const [ password, setPassword ] = useState("");
  const [ error, setError ] = useState("");
  const [ loading, setLoading ] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    const credentials = { email: email, password: password }
    setLoading(true);
    try {
      const response = await dispatch(login(credentials)).unwrap();
      console.log(response)

      if (response?.admin) {
        localStorage.setItem("user", JSON.stringify(response?.admin));
        if (response?.admin?.role === 'projectManager') {
          router.push(`/project-manager/dashboard`);
        } else {
          router.push(`/${response?.admin?.role}/dashboard`);
        }

        Cookies.set("token", response?.tokens?.access?.token)
        Cookies.set("refresh", response?.tokens?.refresh?.token)
      } else {
        setError("Invalid credentials");
      }
      setLoading(false)
    } catch (error) {
      console.log(error)
      toast({
        variant: "destructive",
        description: error?.message,
      });
      setLoading(false)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-[400px]">
        <CardHeader className="space-y-1">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary p-3 rounded-full">
              <LockKeyhole className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl text-center">Welcome</CardTitle>
          <CardDescription className="text-center">
            Enter your credentials to access your dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="text-sm text-red-500 text-center">{error}</div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing..." : "Sign in"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
