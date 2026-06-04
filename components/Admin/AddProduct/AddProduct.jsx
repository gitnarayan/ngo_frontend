"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addDocumentName, createScheme, getDocumentName } from "@/store/admin/admin-slice";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

export default function AddProduct() {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [ isLoading, setIsLoading ] = useState(false);
  const [ isDocLoading, setIsDocLoading ] = useState(false);

  const [ documentName, setDocumentName ] = useState('');
  const [ description, setDescription ] = useState('');
  const [ DOCUMENT_OPTIONS, setDOCUMENT_OPTIONS ] = useState([]);
  const [ open, setOpen ] = useState(false);

  const docList = useSelector((state) => state.adminSlice.documentName)
  // console.log(docList);

  useEffect(() => {
    setDOCUMENT_OPTIONS(docList?.data?.data)
  }, [ docList ])

  const [ formData, setFormData ] = useState({
    name: "",
    compulsoryDocument: [],
    optionalDocument: [],
    description: ''
  });

  useEffect(() => {
    dispatch(getDocumentName())
  }, [])

  const [ formErrors, setFormErrors ] = useState({
    name: "",
    documents: "",
  });

  const handleAddDocument = (type, value) => {
    setFormData((prev) => ({
      ...prev,
      [ type ]: [ ...prev[ type ], value ],
    }));
  };

  const handleRemoveDocument = (type, value) => {
    setFormData((prev) => ({
      ...prev,
      [ type ]: prev[ type ].filter((doc) => doc !== value),
    }));
  };

  const isSelected = (value) => {
    return (
      formData.compulsoryDocument.includes(value) ||
      formData.optionalDocument.includes(value)
    );
  };

  const handleSubmit = async () => {

    let errors = { name: "", documents: "", description: '' };
    let isValid = true;

    if (!formData.name.trim()) {
      errors.name = "Please enter name";
      isValid = false;
    }

    if (
      formData.compulsoryDocument.length === 0 &&
      formData.optionalDocument.length === 0
    ) {
      errors.documents = "Select at least one compulsory or optional document";
      isValid = false;
    }

    setFormErrors(errors);

    if (!isValid) return;

    console.log("Final Data:", formData);
    try {
      setIsLoading(true)
      const res = await dispatch(createScheme(formData)).unwrap();
      console.log("res", res);
      if (res.status === 201) {
        toast({ variant: "success", description: "Create Successfully" });
        setFormData({
          name: "",
          compulsoryDocument: [],
          optionalDocument: [],
          description: ""
        });
      }

    } catch (error) {
      console.log("error", error);
      toast({ variant: "destructive", description: error?.message || "Create Failed!" });
    } finally {
      setIsLoading(false)
    }
  };

  const handleSubmitDoc = async () => {
    if (!documentName.trim()) return;
    if (!description.trim()) return;

    // TODO: Replace this with Redux or API call
    console.log('Document name submitted:', { name: documentName });

    try {
      setIsDocLoading(true)
      const data = { name: documentName, description: description }
      const res = await dispatch(addDocumentName(data)).unwrap();
      console.log("res", res);
      if (res.status === 201) {
        toast({ variant: "success", description: "Create Successfully" });
      }

    } catch (error) {
      console.log("error", error);
      toast({ variant: "destructive", description: error?.message || "Create Failed!" });
    } finally {
      setIsDocLoading(false)
      setDocumentName('');
      setOpen(false);
    }
  };

  return (
    <>
      <div className="p-4 flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button>Add Document</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Document Name</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="document">Document Name</Label>
                <Input
                  id="document"
                  placeholder="Enter document name"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter document name"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <Button onClick={handleSubmitDoc} disabled={isDocLoading}>Submit</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="max-w-2xl p-4 border rounded-lg shadow m-auto">
        <h2 className="text-xl font-bold mb-6">Create Scheme</h2>

        <div className="mb-6">
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            placeholder="e.g., Pen Cart"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {formErrors.name && <p className="text-red-500 text-sm">{formErrors.name}</p>}
        </div>

        <div className="mb-6">
          <Label>Compulsory Documents</Label>
          <Select onValueChange={(val) => handleAddDocument("compulsoryDocument", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Compulsory Document" />
            </SelectTrigger>
            <SelectContent>
              {DOCUMENT_OPTIONS?.map((doc) => (
                <SelectItem
                  key={doc.name}
                  value={doc.name}
                  disabled={isSelected(doc.name)}
                >
                  {doc.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="mt-2 space-y-2">
            {formData?.compulsoryDocument?.map((val) => {
              const doc = DOCUMENT_OPTIONS?.find((d) => d.id === val);
              return (
                <div
                  key={val}
                  className="flex items-center justify-between bg-muted px-3 rounded"
                >
                  <span>{doc?.name || val}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument("compulsoryDocument", val)}
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-2">
          <Label>Optional Documents</Label>
          <Select onValueChange={(val) => handleAddDocument("optionalDocument", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Optional Document" />
            </SelectTrigger>
            <SelectContent>
              {DOCUMENT_OPTIONS?.map((doc) => (
                <SelectItem
                  key={doc.name}
                  value={doc.name}
                  disabled={isSelected(doc.name)}
                >
                  {doc.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="mt-2 space-y-2">
            {formData?.optionalDocument?.map((val) => {
              const doc = DOCUMENT_OPTIONS?.find((d) => d.id === val);
              return (
                <div
                  key={val}
                  className="flex items-center justify-between bg-muted px-3 rounded"
                >
                  <span>{doc?.name || val}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveDocument("optionalDocument", val)}
                  >
                    <X className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="mb-6">
            <Label htmlFor="name">Add Description</Label>
            <Textarea
              id="name"
              placeholder="e.g., Pen Cart"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            {formErrors.description && <p className="text-red-500 text-sm">{formErrors.description}</p>}
          </div>

        </div>
        {formErrors.documents && (
          <p className="text-red-500 text-sm mt-1">{formErrors.documents}</p>
        )}

        <Button className="w-full mt-8" onClick={handleSubmit} disabled={isLoading}>Submit</Button>
      </div>
    </>
  );
}
