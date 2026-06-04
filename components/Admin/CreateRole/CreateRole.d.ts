import React from "react";

declare const CreateRole: React.FC<{
  defaultRole: any;
  isEdit?: boolean;
  editData?: any | null;
  onSuccess?: () => void;
}>;

export default CreateRole;
