import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Filter,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  ReceiptText,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  UserRoundCheck,
  X
} from "lucide-react";
import "./styles.css";

const badgeStyles = {
  Draft: "bg-slate-100 text-slate-700 border-slate-200",
  "Waiting Approval": "bg-amber-50 text-amber-700 border-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200",
  Completed: "bg-cyan-50 text-cyan-700 border-cyan-200",
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Inactive: "bg-slate-100 text-slate-600 border-slate-200",
  Verified: "bg-cyan-50 text-cyan-700 border-cyan-200",
  Review: "bg-amber-50 text-amber-700 border-amber-200",
  Expired: "bg-rose-50 text-rose-700 border-rose-200",
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Overdue: "bg-rose-50 text-rose-700 border-rose-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200"
};

const vendors = [
  {
    id: "VEN-001",
    name: "PT Sinar Global Mandiri",
    category: "IT Hardware",
    legality: "Verified",
    rating: 4.8,
    pic: "Rina Oktaviani",
    email: "rina@sinar-global.co.id",
    phone: "+62 812 5400 1122",
    status: "Active",
    location: "Jakarta",
    spend: 1240000000
  },
  {
    id: "VEN-002",
    name: "CV Prima Sarana Office",
    category: "Office Supplies",
    legality: "Verified",
    rating: 4.4,
    pic: "Dimas Putra",
    email: "dimas@primasarana.id",
    phone: "+62 857 1900 8172",
    status: "Active",
    location: "Bandung",
    spend: 310000000
  },
  {
    id: "VEN-003",
    name: "PT Karya Teknik Nusantara",
    category: "Maintenance",
    legality: "Review",
    rating: 4.1,
    pic: "Maya Siregar",
    email: "maya@karyateknik.co.id",
    phone: "+62 811 3300 9021",
    status: "Active",
    location: "Surabaya",
    spend: 870000000
  },
  {
    id: "VEN-004",
    name: "PT Logis Sentra Abadi",
    category: "Logistics",
    legality: "Verified",
    rating: 4.6,
    pic: "Hendra Wijaya",
    email: "hendra@logissentra.id",
    phone: "+62 813 2200 1717",
    status: "Active",
    location: "Bekasi",
    spend: 660000000
  },
  {
    id: "VEN-005",
    name: "PT Mitra Energi Solusi",
    category: "Utilities",
    legality: "Expired",
    rating: 3.9,
    pic: "Nadia Firmansyah",
    email: "nadia@mitraenergi.co.id",
    phone: "+62 812 4400 9088",
    status: "Inactive",
    location: "Tangerang",
    spend: 190000000
  }
];

const purchaseRequests = [
  { id: "PR-2405-018", requester: "Operations", item: "Laptop business series", category: "IT Hardware", amount: 485000000, status: "Waiting Approval", date: "2026-05-18", priority: "High" },
  { id: "PR-2405-017", requester: "Finance", item: "Document scanner", category: "Office Supplies", amount: 86000000, status: "Approved", date: "2026-05-17", priority: "Medium" },
  { id: "PR-2405-016", requester: "Facilities", item: "Preventive HVAC service", category: "Maintenance", amount: 145000000, status: "Draft", date: "2026-05-15", priority: "Medium" },
  { id: "PR-2405-015", requester: "Warehouse", item: "Monthly trucking lane", category: "Logistics", amount: 230000000, status: "Completed", date: "2026-05-11", priority: "Low" },
  { id: "PR-2405-014", requester: "HRGA", item: "Employee onboarding kit", category: "Office Supplies", amount: 52000000, status: "Rejected", date: "2026-05-09", priority: "Low" }
];

const quotations = [
  { item: "Laptop business series", vendor: "PT Sinar Global Mandiri", unitPrice: 12150000, qty: 40, leadTime: "14 days", warranty: "3 years onsite", score: 94, status: "Approved" },
  { item: "Laptop business series", vendor: "PT Tekno Cipta Integrasi", unitPrice: 12680000, qty: 40, leadTime: "10 days", warranty: "3 years carry-in", score: 89, status: "Waiting Approval" },
  { item: "Laptop business series", vendor: "PT Akses Digital Prima", unitPrice: 11990000, qty: 40, leadTime: "21 days", warranty: "2 years onsite", score: 86, status: "Draft" },
  { item: "Preventive HVAC service", vendor: "PT Karya Teknik Nusantara", unitPrice: 145000000, qty: 1, leadTime: "7 days", warranty: "6 months", score: 91, status: "Waiting Approval" },
  { item: "Preventive HVAC service", vendor: "CV Indo Facility Care", unitPrice: 138000000, qty: 1, leadTime: "12 days", warranty: "3 months", score: 83, status: "Draft" }
];

const purchaseOrders = [
  { id: "PO-2605-031", vendor: "PT Sinar Global Mandiri", item: "Laptop business series", amount: 486000000, status: "Approved", eta: "2026-06-04", owner: "Procurement IT" },
  { id: "PO-2605-030", vendor: "PT Logis Sentra Abadi", item: "Distribution lane Cikarang", amount: 230000000, status: "Completed", eta: "2026-05-26", owner: "Supply Chain" },
  { id: "PO-2605-029", vendor: "CV Prima Sarana Office", item: "Printer toner annual stock", amount: 94000000, status: "Waiting Approval", eta: "2026-06-02", owner: "GA" },
  { id: "PO-2605-028", vendor: "PT Karya Teknik Nusantara", item: "Production line service", amount: 175000000, status: "Draft", eta: "2026-06-08", owner: "Engineering" }
];

const invoices = [
  { id: "INV-2605-112", vendor: "PT Logis Sentra Abadi", po: "PO-2605-030", due: "2026-05-28", amount: 230000000, status: "Pending" },
  { id: "INV-2605-111", vendor: "CV Prima Sarana Office", po: "PO-2605-027", due: "2026-05-21", amount: 42000000, status: "Overdue" },
  { id: "INV-2605-110", vendor: "PT Sinar Global Mandiri", po: "PO-2605-026", due: "2026-05-30", amount: 188000000, status: "Paid" },
  { id: "INV-2605-109", vendor: "PT Karya Teknik Nusantara", po: "PO-2605-025", due: "2026-06-04", amount: 76000000, status: "Pending" }
];

const monthlySpend = [
  { month: "Jan", purchase: 820, savings: 42 },
  { month: "Feb", purchase: 980, savings: 51 },
  { month: "Mar", purchase: 760, savings: 37 },
  { month: "Apr", purchase: 1180, savings: 66 },
  { month: "May", purchase: 1340, savings: 72 },
  { month: "Jun", purchase: 910, savings: 45 }
];

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "vendors", label: "Vendor List", icon: Building2 },
  { id: "requests", label: "Purchase Request", icon: FileText },
  { id: "quotations", label: "Quotation Comparison", icon: SlidersHorizontal },
  { id: "orders", label: "Purchase Order", icon: ShoppingCart },
  { id: "invoices", label: "Invoice Tracking", icon: ReceiptText },
  { id: "approvals", label: "Approval Flow", icon: ClipboardCheck },
  { id: "reports", label: "Reports", icon: FileSpreadsheet }
];

function formatCurrency(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${badgeStyles[status] || badgeStyles.Draft}`}>
      {status}
    </span>
  );
}

function TableShell({ children }) {
  return <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">{children}</div>;
}

function Table({ columns, rows, onRowClick }) {
  return (
    <TableShell>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="whitespace-nowrap px-5 py-3">{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, index) => (
              <tr key={row.id || `${row.vendor}-${index}`} onClick={() => onRowClick?.(row)} className="cursor-pointer bg-white transition hover:bg-cyan-50/40">
                {columns.map((column) => (
                  <td key={column.key} className="whitespace-nowrap px-5 py-4 text-slate-700">
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TableShell>
  );
}

function Modal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4">
      <div className="w-full max-w-2xl rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-marine">Detail Record</p>
            <h3 className="text-lg font-bold text-ink">{item.name || item.id || item.vendor || item.item}</h3>
          </div>
          <button aria-label="Close modal" onClick={onClose} className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-ink">
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-3 p-6 sm:grid-cols-2">
          {Object.entries(item).map(([key, value]) => (
            <div key={key} className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{key}</p>
              <p className="mt-1 text-sm font-medium text-ink">{typeof value === "number" && key !== "rating" && key !== "score" && key !== "qty" ? formatCurrency(value) : value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Login({ onLogin }) {
  return (
    <main className="min-h-screen bg-paper">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <section className="flex flex-col justify-between bg-ink px-8 py-8 text-white sm:px-12">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-mint text-white">
              <PackageCheck size={22} />
            </div>
            <span className="text-xl font-bold">ProcureFlow</span>
          </div>
          <div className="max-w-2xl py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">Enterprise Procurement Workspace</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">Kontrol procurement, vendor, PO, invoice, dan approval dalam satu dashboard internal.</h1>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {["Vendor compliance", "Spend visibility", "Approval control"].map((label) => (
                <div key={label} className="rounded-lg border border-white/15 bg-white/8 p-4">
                  <CheckCircle2 className="text-cyan-200" size={20} />
                  <p className="mt-3 text-sm font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-slate-300">Dummy access for frontend portfolio demonstration.</p>
        </section>
        <section className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-soft">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-marine">Login Dummy</p>
              <h2 className="mt-2 text-2xl font-bold text-ink">Masuk ke Procurement Portal</h2>
            </div>
            <label className="text-sm font-semibold text-slate-700" htmlFor="email">Email perusahaan</label>
            <input id="email" className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-marine focus:ring-2 focus:ring-cyan-100" defaultValue="procurement.manager@company.co.id" />
            <label className="mt-5 block text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
            <input id="password" type="password" className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-marine focus:ring-2 focus:ring-cyan-100" defaultValue="password" />
            <button onClick={onLogin} className="mt-7 flex w-full items-center justify-center gap-2 rounded-md bg-marine px-4 py-3 font-semibold text-white transition hover:bg-ink">
              <ShieldCheck size={18} />
              Sign In
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function Layout({ activePage, setActivePage, children, onLogout }) {
  const active = navItems.find((item) => item.id === activePage);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-white lg:block">
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-marine text-white">
            <PackageCheck size={20} />
          </div>
          <span className="text-lg font-bold">ProcureFlow</span>
        </div>
        <nav className="space-y-1 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={() => setActivePage(item.id)} className={`flex w-full items-center gap-3 rounded-md px-4 py-3 text-left text-sm font-semibold transition ${activePage === item.id ? "bg-cyan-50 text-marine" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}>
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Procurement & Vendor Management</p>
            <h1 className="text-xl font-bold text-ink">{active?.label}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50">
              <Bell size={18} />
            </button>
            <div className="hidden items-center gap-3 rounded-md border border-slate-200 px-3 py-2 sm:flex">
              <UserRoundCheck size={18} className="text-marine" />
              <span className="text-sm font-semibold">Procurement Manager</span>
            </div>
            <button aria-label="Logout" onClick={onLogout} className="rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="border-b border-slate-200 bg-white p-3 lg:hidden">
          <select value={activePage} onChange={(event) => setActivePage(event.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold">
            {navItems.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

function Toolbar({ search, setSearch, status, setStatus, category, setCategory }) {
  const categories = ["All", ...new Set(vendors.map((vendor) => vendor.category))];
  const statuses = ["All", "Draft", "Waiting Approval", "Approved", "Rejected", "Completed", "Active", "Inactive", "Pending", "Paid", "Overdue"];

  return (
    <div className="mb-5 grid gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:grid-cols-[1fr_220px_220px]">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search vendor, PR, PO, invoice, item..." className="h-11 w-full rounded-md border border-slate-300 pl-10 pr-4 text-sm outline-none focus:border-marine focus:ring-2 focus:ring-cyan-100" />
      </div>
      <div className="relative">
        <Filter className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-11 w-full appearance-none rounded-md border border-slate-300 bg-white pl-10 pr-9 text-sm font-medium outline-none focus:border-marine">
          {statuses.map((item) => <option key={item}>{item}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3 text-slate-400" size={18} />
      </div>
      <div className="relative">
        <Building2 className="pointer-events-none absolute left-3 top-3 text-slate-400" size={18} />
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-11 w-full appearance-none rounded-md border border-slate-300 bg-white pl-10 pr-9 text-sm font-medium outline-none focus:border-marine">
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3 text-slate-400" size={18} />
      </div>
    </div>
  );
}

function useFiltered(rows, search, status, category) {
  return useMemo(() => {
    return rows.filter((row) => {
      const haystack = Object.values(row).join(" ").toLowerCase();
      const matchesSearch = haystack.includes(search.toLowerCase());
      const matchesStatus = status === "All" || row.status === status || row.legality === status;
      const matchesCategory = category === "All" || row.category === category;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [rows, search, status, category]);
}

function Dashboard({ setActivePage }) {
  const cards = [
    { label: "Total Request Bulan Ini", value: "48", detail: "+12% from Apr", icon: FileText },
    { label: "PO Aktif", value: "27", detail: "8 awaiting delivery", icon: ShoppingCart },
    { label: "Vendor Terverifikasi", value: "124", detail: "91% compliant", icon: ShieldCheck },
    { label: "Invoice Pending", value: "16", detail: formatCurrency(348000000), icon: ReceiptText }
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button key={card.label} onClick={() => setActivePage(card.label.includes("Vendor") ? "vendors" : card.label.includes("Invoice") ? "invoices" : card.label.includes("PO") ? "orders" : "requests")} className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-cyan-200 hover:shadow-soft">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500">{card.label}</span>
                <span className="grid h-10 w-10 place-items-center rounded-md bg-cyan-50 text-marine"><Icon size={20} /></span>
              </div>
              <p className="mt-4 text-3xl font-bold text-ink">{card.value}</p>
              <p className="mt-2 text-sm font-medium text-slate-500">{card.detail}</p>
            </button>
          );
        })}
      </section>
      <section className="grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Nilai Pembelian per Bulan</h2>
              <p className="text-sm text-slate-500">Dalam juta rupiah, termasuk estimasi savings.</p>
            </div>
            <StatusBadge status="Approved" />
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySpend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip formatter={(value) => `${value} jt`} />
                <Legend />
                <Area type="monotone" dataKey="purchase" name="Purchase Value" stroke="#1f4f63" fill="#9ad9d2" fillOpacity={0.55} />
                <Area type="monotone" dataKey="savings" name="Savings" stroke="#c9842b" fill="#f2c37b" fillOpacity={0.45} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">Approval Queue</h2>
          <div className="mt-5 space-y-4">
            {purchaseRequests.slice(0, 4).map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
                <div>
                  <p className="font-semibold text-ink">{item.id}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.item}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function DataPage({ title, description, rows, columns }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const filtered = useFiltered(rows, search, status, category);

  return (
    <>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600">{filtered.length} records</div>
      </div>
      <Toolbar search={search} setSearch={setSearch} status={status} setStatus={setStatus} category={category} setCategory={setCategory} />
      <Table rows={filtered} columns={columns} onRowClick={setSelected} />
      <Modal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}

function QuotationPage() {
  return (
    <DataPage
      title="Quotation Comparison"
      description="Perbandingan harga, SLA, warranty, dan procurement score dari vendor shortlisted."
      rows={quotations}
      columns={[
        { key: "item", label: "Item" },
        { key: "vendor", label: "Vendor" },
        { key: "unitPrice", label: "Unit Price", render: (row) => formatCurrency(row.unitPrice) },
        { key: "qty", label: "Qty" },
        { key: "total", label: "Total", render: (row) => formatCurrency(row.unitPrice * row.qty) },
        { key: "leadTime", label: "Lead Time" },
        { key: "warranty", label: "Warranty" },
        { key: "score", label: "Score", render: (row) => <span className="font-bold text-marine">{row.score}</span> },
        { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> }
      ]}
    />
  );
}

function ApprovalFlow() {
  const defaultStatuses = {
    "PR-2405-018": "Waiting Approval",
    "PR-2405-017": "Approved",
    "PO-2605-029": "Waiting Approval",
    "INV-2605-112": "Pending"
  };
  const [statuses, setStatuses] = useState(() => JSON.parse(localStorage.getItem("procureflow-approvals") || JSON.stringify(defaultStatuses)));
  const items = [
    { id: "PR-2405-018", type: "Purchase Request", owner: "Operations", value: 485000000, step: "Procurement Manager" },
    { id: "PR-2405-017", type: "Purchase Request", owner: "Finance", value: 86000000, step: "Finance Controller" },
    { id: "PO-2605-029", type: "Purchase Order", owner: "GA", value: 94000000, step: "Director Approval" },
    { id: "INV-2605-112", type: "Invoice", owner: "AP Team", value: 230000000, step: "Payment Verification" }
  ];

  function updateStatus(id, status) {
    const next = { ...statuses, [id]: status };
    setStatuses(next);
    localStorage.setItem("procureflow-approvals", JSON.stringify(next));
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-ink">Approval Flow</h2>
        <p className="mt-1 text-sm text-slate-500">Simulasi perubahan status tersimpan di LocalStorage browser.</p>
      </div>
      <div className="grid gap-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid gap-3 sm:grid-cols-[180px_1fr_1fr_1fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Document</p>
                  <p className="mt-1 font-bold text-ink">{item.id}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Type</p>
                  <p className="mt-1 font-semibold">{item.type}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Current Step</p>
                  <p className="mt-1 font-semibold">{item.step}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Value</p>
                  <p className="mt-1 font-semibold">{formatCurrency(item.value)}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={statuses[item.id]} />
                {["Approved", "Rejected", "Completed"].map((status) => (
                  <button key={status} onClick={() => updateStatus(item.id, status)} className="rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-marine hover:text-marine">
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reports() {
  const categorySpend = vendors.map((vendor) => ({ category: vendor.category, spend: Math.round(vendor.spend / 1000000) }));

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.85fr]">
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-ink">Spend by Vendor Category</h2>
        <div className="mt-5 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categorySpend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip formatter={(value) => `${value} jt`} />
              <Bar dataKey="spend" name="Spend" fill="#2d9a8d" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold text-ink">Procurement Health</h2>
        <div className="mt-5 space-y-5">
          {[
            ["On-time Delivery", "93%"],
            ["Vendor Compliance", "91%"],
            ["PO Cycle Efficiency", "87%"],
            ["Invoice Match Rate", "96%"]
          ].map(([label, value]) => (
            <div key={label}>
              <div className="mb-2 flex justify-between text-sm font-semibold">
                <span>{label}</span>
                <span className="text-marine">{value}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-100">
                <div className="h-2 rounded-full bg-mint" style={{ width: value }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [loggedIn, setLoggedIn] = useState(() => localStorage.getItem("procureflow-login") === "true");
  const [activePage, setActivePage] = useState("dashboard");

  function login() {
    localStorage.setItem("procureflow-login", "true");
    setLoggedIn(true);
  }

  function logout() {
    localStorage.removeItem("procureflow-login");
    setLoggedIn(false);
  }

  if (!loggedIn) return <Login onLogin={login} />;

  const pages = {
    dashboard: <Dashboard setActivePage={setActivePage} />,
    vendors: <DataPage title="Vendor List" description="Master vendor dengan legalitas, PIC, rating, kategori, dan status aktif." rows={vendors} columns={[
      { key: "id", label: "Vendor ID" },
      { key: "name", label: "Vendor Name" },
      { key: "category", label: "Category" },
      { key: "legality", label: "Legalitas", render: (row) => <StatusBadge status={row.legality} /> },
      { key: "rating", label: "Rating", render: (row) => <span className="font-bold text-marine">{row.rating.toFixed(1)}</span> },
      { key: "pic", label: "PIC" },
      { key: "phone", label: "Contact" },
      { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> }
    ]} />,
    requests: <DataPage title="Purchase Request" description="Daftar kebutuhan pembelian dari user department hingga siap approval." rows={purchaseRequests} columns={[
      { key: "id", label: "PR No" },
      { key: "requester", label: "Requester" },
      { key: "item", label: "Item" },
      { key: "category", label: "Category" },
      { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
      { key: "priority", label: "Priority" },
      { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> }
    ]} />,
    quotations: <QuotationPage />,
    orders: <DataPage title="Purchase Order" description="Monitoring PO aktif, owner, estimasi kedatangan, dan nilai order." rows={purchaseOrders} columns={[
      { key: "id", label: "PO No" },
      { key: "vendor", label: "Vendor" },
      { key: "item", label: "Item" },
      { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
      { key: "eta", label: "ETA" },
      { key: "owner", label: "Owner" },
      { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> }
    ]} />,
    invoices: <DataPage title="Invoice Tracking" description="Status invoice, due date, dan keterkaitan invoice terhadap purchase order." rows={invoices} columns={[
      { key: "id", label: "Invoice No" },
      { key: "vendor", label: "Vendor" },
      { key: "po", label: "PO Ref" },
      { key: "due", label: "Due Date" },
      { key: "amount", label: "Amount", render: (row) => formatCurrency(row.amount) },
      { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> }
    ]} />,
    approvals: <ApprovalFlow />,
    reports: <Reports />
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} onLogout={logout}>
      {pages[activePage]}
    </Layout>
  );
}

createRoot(document.getElementById("root")).render(<App />);
