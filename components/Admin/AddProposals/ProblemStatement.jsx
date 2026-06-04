"use client"

import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { addProblemStatement } from "@/store/features/project-slice";

// eslint-disable-next-line react/prop-types
function ProblemStatement({ activeTab }) {
  const dispatch = useDispatch();
  const { toast } = useToast();

  const projectData = useSelector((state) => state.projectSlice.currentProject);
  const problemStatement = projectData?.data?.project?.problemStatement
  console.log(projectData?.data?.project);


  const [ formData, setFormData ] = useState({
    executiveSummary: problemStatement?.executiveSummary || "",
    problemStatement: problemStatement?.problemStatement || "",
    beneficiaryData: problemStatement?.beneficiaryData || "",
    indirectBenefits: problemStatement?.indirectBenefits || ""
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

    const submitData = {
      formData: formData,
      id: projectData.data.project.id,
    };

    try {
      const response = await dispatch(addProblemStatement(submitData)).unwrap();
      console.log("Problem statement saved:", response);
      if (response?.project) {
        activeTab("indicators");
        toast({
          variant: "success",
          description: 'Statement added',
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="executiveSummary">
              Executive Summary (Not more than 1 page)
            </Label>
            <Textarea
              id="executiveSummary"
              name="executiveSummary"
              value={formData.executiveSummary}
              onChange={handleChange}
              placeholder="Provide an executive summary of the intervention..."
              className="min-h-[150px]"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="problemStatement">
              What is the problem (Not more than 300 words)
            </Label>
            <Textarea
              id="problemStatement"
              name="problemStatement"
              value={formData.problemStatement}
              onChange={handleChange}
              placeholder="Describe the problem that this intervention addresses..."
              className="min-h-[150px]"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="beneficiaryData">Beneficiary Community data</Label>
            <Textarea
              id="beneficiaryData"
              name="beneficiaryData"
              value={formData.beneficiaryData}
              onChange={handleChange}
              placeholder="Describe the beneficiary community..."
              className="min-h-[150px]"
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="indirectBenefits">
              Indirect benefits of the intervention
            </Label>
            <Textarea
              id="indirectBenefits"
              name="indirectBenefits"
              value={formData.indirectBenefits}
              onChange={handleChange}
              placeholder="Describe the indirect benefits..."
              className="min-h-[100px]"
              required
            />
          </div>
        </div>

        <div className="flex justify-end gap-6 mt-6">
          <Button type="button" variant="outline" onClick={() => activeTab("location")} disabled={projectData?.isLoading}>
            Previous
          </Button>
          <Button type="submit" disabled={projectData?.isLoading}>
            {projectData?.isLoading && <><Loader2 size={16} className="animate-spin" />&nbsp;</>}
            {projectData?.isLoading ? "Saving..." : "Next"}
          </Button>
        </div>
      </form>
    </>
  );
}

export default ProblemStatement;
