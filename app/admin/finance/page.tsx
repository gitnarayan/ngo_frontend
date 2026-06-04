export default function FinancePage() {
  return (
    <div className="p-6 bg-white border rounded-md">
      <h1 className="text-2xl font-bold">Finance Overview</h1>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="border p-4 rounded">Budget</div>
        <div className="border p-4 rounded">Expenses</div>
        <div className="border p-4 rounded">Invoices</div>
      </div>
    </div>
  );
}