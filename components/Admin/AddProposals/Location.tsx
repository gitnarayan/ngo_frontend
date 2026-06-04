/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addLocation } from "@/store/features/project-slice";
import { useToast } from "@/hooks/use-toast"
import { ToastAction } from "@/components/ui/toast";
import type { RootState } from "@/store/store";
import type { AppDispatch } from "@/store/store";
import { LocationForm } from "@/types/project";


interface SubmitData {
  formData: LocationForm;
  id: string | undefined;
}

function Location({ activeTab }: { activeTab: (tab: string) => void }) {
  const dispatch = useDispatch<AppDispatch>();
  const { toast } = useToast()

  const LocationInfo = useSelector((state: RootState) => state.projectSlice.currentProject);
  const LocationInfoData = (LocationInfo?.data as any)?.project?.location
  console.log(LocationInfo?.data);

  const [formData, setFormData] = useState<LocationForm>({
    village: LocationInfoData?.village || "",
    block: LocationInfoData?.block || "",
    district: LocationInfoData?.district || "",
    state: LocationInfoData?.state || "",
    communityData: LocationInfoData?.communityData || ""
  });

  const projectData: any = useSelector((state: RootState) => state.projectSlice.currentProject);

  useEffect(() => {
    // console.log("id Data:", projectData?.data?.project?.id);
    // console.log("data:/", projectData);
    if (projectData?.data?.length === 0) {
      console.log("nothing in toast");
    }
  }, [projectData]);

  // Update form data when input changes
  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (projectData?.data?.length === 0) {
      toast({
        variant: "destructive",
        title: "Missing Project",
        description: "Please complete the Basic Info first.",
        action: <ToastAction altText="Try again" onClick={() => activeTab('basic-info')}>Go Back</ToastAction>,
      })
      return;
    }

    const submitData: SubmitData = { formData: formData, id: projectData?.data?.project?.id }
    console.log("Form Data:", submitData);
    const response = await dispatch(addLocation(submitData)).unwrap();
    console.log("response-", response)
    if ((response as any)?.project) {
      activeTab('problem')
      toast({
        variant: "success",
        description: 'Location added',
      });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="village">Village / Locality (urban area)</Label>
          <Input id="village" name="village" value={formData.village} onChange={handleChange} required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="block">Block</Label>
          <Input id="block" name="block" value={formData.block} onChange={handleChange} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="district">District</Label>
            <Input id="district" name="district" value={formData.district} onChange={handleChange} required />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="state">State</Label>
            <Input id="state" name="state" value={formData.state} onChange={handleChange} required />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="community-data">Data about targeted community</Label>
          <Textarea
            id="communityData"
            placeholder="Describe the targeted community..."
            className="min-h-[150px]"
            name="communityData" value={formData.communityData} onChange={handleChange}
            required
          />
        </div>
      </div>
      <div className="flex justify-end gap-6 mt-6">
        <Button type="button" variant="outline" onClick={() => activeTab('basic-info')} disabled={projectData?.isLoading}>Previous</Button>
        <Button type="submit" disabled={projectData?.isLoading}>
          {projectData?.isLoading && <><Loader2 size={16} className="animate-spin" />&nbsp;</>}
          {projectData?.isLoading ? 'save..' : 'Next'}
        </Button>
      </div>
    </form>
  );
}

export default Location;
