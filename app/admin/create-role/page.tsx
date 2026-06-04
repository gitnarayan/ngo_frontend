import CreateRole from "@/components/Admin/CreateRole/CreateRole";

export default function Page() {
  return (
    <CreateRole
      defaultRole="employee"
      isEdit={false}
      editData={null}
      onSuccess={() => {}}
    />
  );
}