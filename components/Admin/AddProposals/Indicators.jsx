"use client"

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { addIndicators } from "@/store/features/project-slice";

// eslint-disable-next-line react/prop-types
function Indicators({ activeTab }) {
  const dispatch = useDispatch();
  const { toast } = useToast();

  const projectData = useSelector((state) => state.projectSlice.currentProject);
  const indicators = projectData?.data?.project?.indicators
  console.log(projectData?.data);

  const [ formData, setFormData ] = useState({
    outputIndicators: indicators?.outputIndicators || "",
    outcomeIndicators: indicators?.outcomeIndicators || "",
    targetBeneficiaries: indicators?.targetBeneficiaries || "",
    programsToBeConducted: indicators?.programsToBeConducted ||  ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [ name ]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!projectData?.data?.project?.id) {
      toast({
        variant: "destructive",
        title: "Missing Project",
        description: "Please complete the Basic Info first.",
        action: (
          <ToastAction altText="Go Back" onClick={() => activeTab("basic-info")}>
            Go Back
          </ToastAction>
        ),
      });
      return;
    }

    const submitData = { formData: formData, id: projectData.data.project.id };

    try {
      const response = await dispatch(addIndicators(submitData)).unwrap();
      console.log("Indicators saved:", response);
      if (response?.project) {
        activeTab("budget");
        toast({
          variant: "success",
          description: 'Budget added',
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        variant: "destructive",
        description: error?.message,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="outputIndicators">Output indicators expected</Label>
          <Textarea
            id="outputIndicators"
            name="outputIndicators"
            value={formData.outputIndicators}
            onChange={handleChange}
            placeholder="Describe the output indicators..."
            className="min-h-[150px]"
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="outcomeIndicators">Outcome indicators expected</Label>
          <Textarea
            id="outcomeIndicators"
            name="outcomeIndicators"
            value={formData.outcomeIndicators}
            onChange={handleChange}
            placeholder="Describe the outcome indicators..."
            className="min-h-[150px]"
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="targetBeneficiaries">Target beneficiaries</Label>
          <Textarea
            id="targetBeneficiaries"
            name="targetBeneficiaries"
            value={formData.targetBeneficiaries}
            onChange={handleChange}
            placeholder="Describe the target beneficiaries..."
            className="min-h-[100px]"
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="programs">Programs to be conducted</Label>
          <Textarea
            id="programsToBeConducted"
            name="programsToBeConducted"
            value={formData.programsToBeConducted}
            onChange={handleChange}
            placeholder="Describe the programs to be conducted..."
            className="min-h-[150px]"
            required
          />
        </div>
      </div>

      <div className="flex justify-end gap-6 mt-6">
        <Button type="button" variant="outline" onClick={() => activeTab("problem")} disabled={projectData?.isLoading}>
          Previous
        </Button>
        <Button type="submit" disabled={projectData?.isLoading}>
          {projectData?.isLoading && <><Loader2 size={16} className="animate-spin" />&nbsp;</>}
          {projectData?.isLoading ? "Saving..." : "Next"}
        </Button>
      </div>
    </form>
  );
}

export default Indicators;
