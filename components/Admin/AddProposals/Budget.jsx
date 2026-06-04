"use client";

import React, { useState, useEffect } from "react";
import { MdDelete } from "react-icons/md";
import { RxCrossCircled } from "react-icons/rx";
import { GrAddCircle } from "react-icons/gr";
import { FcAddRow } from "react-icons/fc";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { addBudget } from "@/store/features/project-slice";

const defaultRows = [
  { id: 1, isBudgetHead: true, budgetHead: "Budget Head" },
  {
    id: 2,
    srNo: 1,
    particular: "",
    unit: "",
    rate: "",
    duration: "",
    total: "",
    remarks: "",
    includeInAdmin: true,
  },
];

export default function BudgetTable({ activeTab }) {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const [ rows, setRows ] = useState(defaultRows);
  const [ adminPercent, setAdminPercent ] = useState(5);
  const [ budgetData, setBudgetData ] = useState(null);

  const projectData = useSelector((state) => state.projectSlice.currentProject);
  const budget = projectData?.data?.project?.budget?.budgetData;

  const isLoading = !projectData;

  useEffect(() => {
    if (budget) {
      setBudgetData(budget);
      setAdminPercent(Number(budget.adminPercent) || 5);
    } else {
      setRows(defaultRows);
      setAdminPercent(5);
    }
  }, [ budget ]);

  useEffect(() => {
    if (budgetData && budgetData.sections && budgetData.sections.length > 0) {
      const loadedRows = [];

      budgetData.sections.forEach((section) => {
        loadedRows.push({
          id: Date.now() + Math.random(),
          isBudgetHead: true,
          budgetHead: section.budgetHead,
        });

        section.items.forEach((item) => {
          loadedRows.push({
            id: Date.now() + Math.random(),
            srNo: Number(item.srNo),
            particular: item.particular,
            unit: item.unit,
            rate: item.rate,
            duration: item.duration,
            total: item.total,
            remarks: item.remarks,
            includeInAdmin: item.includeInAdmin ?? true, // ✅ default checked
          });
        });
      });

      setRows(loadedRows);
    }
  }, [ budgetData ]);

  const recalculateSrNos = (data) => {
    let counter = 1;
    return data.map((row) => {
      if (!row.isBudgetHead) {
        return { ...row, srNo: counter++ };
      }
      return row;
    });
  };

  const addRow = (index) => {
    const newRow = {
      id: Date.now(),
      particular: "",
      unit: "",
      rate: "",
      duration: "",
      total: "",
      remarks: "",
      includeInAdmin: true,
    };
    const updatedRows = [ ...rows ];
    updatedRows.splice(index + 1, 0, newRow);
    setRows(recalculateSrNos(updatedRows));
  };

  // const addBudgetHead = (index) => {
  //   const newHead = {
  //     id: Date.now(),
  //     isBudgetHead: true,
  //     budgetHead: "New Budget Head",
  //   };
  //   const updatedRows = [ ...rows ];
  //   updatedRows.splice(index + 1, 0, newHead);
  //   setRows(recalculateSrNos(updatedRows));
  // };

  const addBudgetHead = (index) => {
    const newHead = {
      id: Date.now(),
      isBudgetHead: true,
      budgetHead: "New Budget Head",
    };

    const newRow = {
      id: Date.now() + 1,
      particular: "",
      unit: "",
      rate: "",
      duration: "",
      total: "",
      remarks: "",
      includeInAdmin: true,
    };

    const updatedRows = [ ...rows ];
    updatedRows.splice(index + 1, 0, newHead);
    updatedRows.splice(index + 2, 0, newRow);

    setRows(recalculateSrNos(updatedRows));
  };


  const removeRow = (index) => {
    const updatedRows = rows.filter((_, i) => i !== index);
    if (
      updatedRows.length === 0 ||
      !updatedRows.some((row) => row.isBudgetHead)
    ) {
      setRows(recalculateSrNos([ ...defaultRows ]));
    } else {
      setRows(recalculateSrNos(updatedRows));
    }
  };

  const handleChange = (id, field, value) => {
    const updatedRows = rows.map((row) => {
      if (row.id === id) {
        const updatedRow = { ...row, [ field ]: value };
        if (!row.isBudgetHead && [ "unit", "rate", "duration" ].includes(field)) {
          const unit = Number(updatedRow.unit);
          const rate = Number(updatedRow.rate);
          const duration = Number(updatedRow.duration);
          updatedRow.total = unit * rate * duration || "";
        }
        return updatedRow;
      }
      return row;
    });
    setRows(updatedRows);
  };

  const toggleIncludeInAdmin = (id) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, includeInAdmin: !row.includeInAdmin } : row
      )
    );
  };

  const getBudgetSectionsWithTotals = () => {
    const sections = [];
    let currentSection = null;

    for (let i = 0; i < rows?.length; i++) {
      const row = rows[ i ];
      if (row.isBudgetHead) {
        if (currentSection) sections.push(currentSection);
        currentSection = { head: row, items: [], total: 0 };
      } else {
        if (!currentSection) {
          currentSection = {
            head: {
              id: Date.now(),
              isBudgetHead: true,
              budgetHead: "Untitled Budget Head",
            },
            items: [],
            total: 0,
          };
        }
        const total = Number(row.total) || 0;
        currentSection.items.push(row);
        currentSection.total += total;
      }
    }

    if (currentSection) sections.push(currentSection);
    return sections;
  };

  const sections = getBudgetSectionsWithTotals();
  const totalSum = sections.reduce((acc, section) => acc + section.total, 0);

  // ✅ Only include rows with includeInAdmin = true
  const adminBase = rows
    .filter((r) => !r.isBudgetHead && r.includeInAdmin)
    .reduce((sum, r) => sum + (Number(r.total) || 0), 0);

  const adminAmount = adminBase * (adminPercent / 100);
  const finalTotal = totalSum + adminAmount;

  const handleSubmit = async () => {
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
    const SubmitBudgetData = {
      adminPercent,
      totalSum,
      adminAmount,
      finalTotal,
      sections: sections.map((section) => ({
        budgetHead: section.head.budgetHead,
        items: section.items.map((item) => ({
          srNo: item.srNo,
          particular: item.particular,
          unit: item.unit,
          rate: item.rate,
          duration: item.duration,
          total: item.total,
          remarks: item.remarks,
          includeInAdmin: item.includeInAdmin, // ✅ Save to DB
        })),
        sectionTotal: section.total,
      })),
    };

    const submitData = {
      formData: { budgetData: SubmitBudgetData },
      id: projectData.data.project.id,
    };
    console.log("Saved Budget Table JSON:", submitData);
    try {
      const response = await dispatch(addBudget(submitData)).unwrap();
      console.log("Budget response:", response);
      if (response?.project) {
        activeTab("upload-pdf");
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return (
    <div className="px-4 pt-4">
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 size={24} className="animate-spin" />
          <span className="ml-2">Loading budget data...</span>
        </div>
      ) : (
        <>
          {rows.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No budget data available. Start by adding budget items below.
            </div>
          ) : (
            <table className="w-full border border-gray-300 text-sm">
              <thead>
                <tr className="bg-blue-200 text-black">
                  <th className="border px-2 py-1">Sr.No.</th>
                  <th className="border px-2 py-1">Particulars</th>
                  <th className="border px-2 py-1 w-14">Unit</th>
                  <th className="border px-2 py-1 w-28">Rate</th>
                  <th className="border px-2 py-1 w-14">Duration</th>
                  <th className="border px-2 py-1 w-32">Total</th>
                  <th className="border px-2 py-1">Remarks</th>
                  <th className="border px-2 py-1">Admin Cost</th> {/* ✅ New column */}
                  <th className="border px-2 py-1">Action</th>
                </tr>
              </thead>
              <tbody>
                {sections?.map((section, secIndex) => (
                  <React.Fragment key={section.head.id}>
                    <tr className="bg-yellow-300">
                      <td
                        colSpan={9}
                        className="w-full font-semibold text-md border px-2 py-1 text-center min-w-max"
                      >
                        <div className="flex items-center">
                          <input
                            value={section.head.budgetHead}
                            onChange={(e) =>
                              handleChange(
                                section.head.id,
                                "budgetHead",
                                e.target.value
                              )
                            }
                            className="w-full text-center font-semibold bg-yellow-300 p-1 outline-1 outline-gray-500"
                          />
                          <div
                            onClick={() => removeRow(rows.indexOf(section.head))}
                            className="ml-2 cursor-pointer"
                          >
                            <MdDelete size={20} color="red" />
                          </div>
                        </div>
                      </td>
                    </tr>
                    {section?.items?.map((row) => (
                      <tr key={row.id} className="border-t">
                        <td className="border px-2 py-1 text-center">{row.srNo}</td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.particular}
                            onChange={(e) =>
                              handleChange(row.id, "particular", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.unit}
                            onChange={(e) =>
                              handleChange(row.id, "unit", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.rate}
                            onChange={(e) =>
                              handleChange(row.id, "rate", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.duration}
                            onChange={(e) =>
                              handleChange(row.id, "duration", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.total}
                            onChange={(e) =>
                              handleChange(row.id, "total", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1">
                          <input
                            value={row.remarks}
                            onChange={(e) =>
                              handleChange(row.id, "remarks", e.target.value)
                            }
                            className="w-full"
                          />
                        </td>
                        <td className="border px-2 py-1 text-center">
                          <input
                            type="checkbox"
                            checked={row.includeInAdmin}
                            onChange={() => toggleIncludeInAdmin(row.id)}
                          />
                        </td>
                        <td className="border px-2 py-1 flex items-center gap-2">
                          <div
                            onClick={() => addRow(rows.indexOf(row))}
                            className="cursor-pointer"
                          >
                            <GrAddCircle size={16} color="green" />
                          </div>
                          <div
                            onClick={() => removeRow(rows.indexOf(row))}
                            className="cursor-pointer"
                          >
                            <RxCrossCircled size={16} color="red" />
                          </div>
                          <div
                            onClick={() => addBudgetHead(rows.indexOf(row))}
                            className="cursor-pointer"
                          >
                            <FcAddRow size={24} />
                          </div>
                        </td>
                      </tr>
                    ))}
                    <tr className="font-bold border-t bg-orange-100">
                      <td colSpan={5}></td>
                      <td className="border px-2 py-1 text-center">
                        {String.fromCharCode(65 + secIndex)}
                      </td>
                      <td className="border px-2 py-1">{section.total}</td>
                      <td colSpan={3}></td>
                    </tr>
                  </React.Fragment>
                ))}
                <tr className="font-bold border-t bg-yellow-100">
                  <td colSpan={6} className="border px-2 py-1">
                    Total A+B+C...
                  </td>
                  <td className="border px-2 py-1">{totalSum}</td>
                  <td colSpan={3}></td>
                </tr>
                <tr className="font-bold border-t bg-yellow-100">
                  <td colSpan={6} className="border px-2 py-1">
                    Admin @ {adminPercent}%
                  </td>
                  <td className="border px-2 py-1">{adminAmount?.toFixed(2)}</td>
                  <td colSpan={3}>
                    <input
                      type="number"
                      value={adminPercent}
                      onChange={(e) => setAdminPercent(Number(e.target.value))}
                      className="w-16 text-right"
                    />{" "}
                    %
                  </td>
                </tr>
                <tr className="font-bold border-t bg-yellow-200">
                  <td colSpan={6} className="border px-2 py-1">
                    Final Total
                  </td>
                  <td className="border px-2 py-1">{finalTotal?.toFixed(2)}</td>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          )}
        </>
      )}

      <div className="flex justify-end gap-6 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={() => activeTab("indicators")}
          disabled={projectData?.isLoading}
        >
          Previous
        </Button>
        <Button onClick={handleSubmit} disabled={projectData?.isLoading}>
          {projectData?.isLoading && (
            <>
              <Loader2 size={16} className="animate-spin" />
              &nbsp;
            </>
          )}
          {projectData?.isLoading ? "Saving..." : "Next"}
        </Button>
      </div>
    </div>
  );
}
