"use client"

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import apiClient from "@/lib/apiClient";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { clearProjectData } from "@/store/features/project-slice";

// eslint-disable-next-line react/prop-types
const UploadPdf = ({ activeTab }) => {
  const route = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();
  const inputRef = useRef(null);
  const [ isLoading, setIsLoading ] = useState(false)
  const [ file, setFile ] = useState(null);
  const [ showSuccessDialog, setShowSuccessDialog ] = useState(false);
  const [ dragActive, setDragActive ] = useState(false);
  const projectData = useSelector((state) => state.projectSlice.currentProject);
  const projectId = projectData?.data?.project?.id;
  // const projectId = '681c5bea1d894c1a4bd1ba29';

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[ 0 ]) {
      const droppedFile = e.dataTransfer.files[ 0 ];
      if (droppedFile.type === "application/pdf") {
        setFile(droppedFile);
      } else {
        toast({
          variant: "destructive",
          description: "Please upload a valid PDF file.",
        });
      }
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[ 0 ];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else {
      toast({
        variant: "destructive",
        description: "Please upload a valid PDF file.",
      });
    }
  };

  const handleSubmit = async () => {

    if (!projectId) {
      toast({
        variant: "destructive",
        title: "Missing Project",
        description: "Please complete Basic Info first.",
        action: (
          <ToastAction altText="Go Back" onClick={() => activeTab("basic-info")}>
            Go Back
          </ToastAction>
        ),
      });
      return;
    } else if (!file) {
      toast({
        title: "File is missing",
        description: "Please Upload file",
      });
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setIsLoading(true)
    try {
      for (const [ key, value ] of formData.entries()) {
        console.log(`${key}:`, value);
      }
      const res = await apiClient.patch(`/project/upload-pdf/${projectId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      console.log(res);
      if (res?.data?.project) {
        setShowSuccessDialog(true);
      }

      setIsLoading(false)
    } catch (err) {
      console.error(err);
      setIsLoading(false)
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    setFile(null);
  };

  const handleNewProject = () => {
    dispatch(clearProjectData());
    activeTab("basic-info");
  }

  return (
    <>
      <div className="w-full mx-auto mt-10 space-y-4">
        <Card
          className={cn(
            "transition duration-300 border-dashed border-2 cursor-pointer",
            dragActive ? "border-blue-500 bg-blue-50" : "border-blue-300"
          )}
          onDragEnter={handleDrag}
        >
          <CardContent className="p-6 ">
            <form
              onDragEnter={handleDrag}
              onSubmit={(e) => e.preventDefault()}
              className={cn("w-full border bg-slate-50 rounded-md", dragActive ? "border-blue-300 bg-sky-50" : "border-blue-100")}
            >
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
                ref={inputRef}
              />
              <Label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center h-40 w-full text-center cursor-pointer"
                onDrop={handleDrop}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
              >
                <p className="text-gray-700">
                  Drag & drop your PDF here or <span className="text-blue-600 underline">click to upload</span>
                </p>
                {file && (
                  <div className="mt-6 text-sm text-green-600 flex items-center gap-4">
                    <span>{file.name}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={handleDelete}
                      className="text-red-500 hover:text-red-700 p-0 h-auto"
                    >
                      Remove
                    </Button>
                  </div>
                )}
              </Label>
            </form>
          </CardContent>
        </Card >
      </div >

      <div className="flex justify-end gap-6 mt-6">
        <Button type="button" variant="outline" onClick={handleNewProject} disabled={isLoading}>
          Previous
        </Button>
        <Button onClick={handleSubmit} disabled={isLoading}>
          {isLoading && <><Loader2 size={16} className="animate-spin" />&nbsp;</>}
          {isLoading ? "Submitting..." : "Submit"}
        </Button>
      </div>
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-emerald-500">Project Created Successfully</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-muted-foreground">
            Do you want to create a new project or view the project list?
          </div>
          <div className="w-full flex justify-center gap-6 mt-6">
            <Button variant="outline" onClick={() => { route.push('/admin/projects') }}>
              View Project List
            </Button>
            <Button onClick={handleNewProject}>
              Create New Project
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default UploadPdf;