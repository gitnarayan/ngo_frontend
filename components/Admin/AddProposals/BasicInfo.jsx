import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { clearProjectData, createProject } from "@/store/features/project-slice";
import { Loader2, RefreshCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// eslint-disable-next-line react/prop-types
function BasicInfo({ activeTab }) {
  const dispatch = useDispatch()
  const { toast } = useToast();

  const basicInfo = useSelector((state) => state.projectSlice.currentProject);
  const basicInfoData = basicInfo?.data?.project?.basicInfo
  console.log(basicInfo?.data);

  const [ formData, setFormData ] = useState({
    title: basicInfoData?.title || "",
    organization: basicInfoData?.organization || "",
    totalCost: basicInfoData?.totalCost || "",
    totalCost: basicInfoData?.totalBeneficiaries || "",
    startDate: basicInfoData?.startDate?.split("T")[ 0 ] || "",
    endDate: basicInfoData?.endDate?.split("T")[ 0 ] || "",
    name: basicInfoData?.name || "",
    designation: basicInfoData?.designation || "",
    mobile: basicInfoData?.mobile || "",
    email: basicInfoData?.email || "",
    about: basicInfoData?.about || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [ name ]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    try {
      const response = await dispatch(createProject(formData)).unwrap();
      console.log("response-", response)
      if (response?.project) {
        activeTab('location')
        toast({
          variant: "success",
          description: 'Basic Info added',
        });
      }

    } catch (error) {
      console.log("error-", error)
      toast({
        variant: "destructive",
        description: error?.message,
      });
    }

  };

  const handelClearForm = () => {
    console.log(dispatch(clearProjectData()))
    dispatch(clearProjectData());

    setFormData({
      title: "",
      organization: "",
      totalCost: "",
      startDate: "",
      endDate: "",
      name: "",
      designation: "",
      mobile: "",
      email: "",
      about: ""
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="title">Title of the intervention</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="organization">Name of applicant (organization)</Label>
          <Input
            id="organization"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="totalCost">Total totalCost of the intervention</Label>
          <Input
            id="totalCost"
            name="totalCost"
            type="number"
            value={formData.totalCost}
            onChange={handleChange}
            required
          />
        </div>
        <div className="grid gap-2">
            <Label htmlFor="totalBeneficiaries">Total Beneficiaries</Label>
          <Input
              id="totalBeneficiaries"
              name="totalBeneficiaries"
            type="number"
              value={formData.totalBeneficiaries}
            onChange={handleChange}
            required
          />
        </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="startDate">Start Date</Label>
            <Input
              id="startDate"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="endDate">End Date</Label>
            <Input
              id="endDate"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="contact-name">Spoc Person Name</Label>
            <Input
              id="contact-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="contact-designation">Designation</Label>
            <Input
              id="contact-designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="contact-mobile">Mobile Number</Label>
            <Input
              id="contact-mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="contact-email">Email Id</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="about">About Us</Label>
          <Textarea
            id="about"
            name="about"
            value={formData.about}
            onChange={handleChange}
            placeholder="Describe this organization..."
            className="min-h-[150px]"
            required
          />
        </div>
      </div>
      {/* <Button type="submit">Submit</Button> */}
      <div className="flex justify-between gap-6">
        <div onClick={handelClearForm} className="flex items-center cursor-pointer gap-2 border px-4 py-2 rounded-md">Refresh <RefreshCcw size={14} /></div>
        <div className="flex gap-6">
          <Button type="button" variant="outline" disabled>
            Previous
          </Button>
          <Button type="submit" disabled={basicInfo?.isLoading}>
            {basicInfo?.isLoading && <><Loader2 size={16} className="animate-spin" />&nbsp;</>}
            {basicInfo?.isLoading ? 'saving..' : 'Next'}
          </Button>
        </div>
      </div>
    </form>
  );
}

export default BasicInfo;
