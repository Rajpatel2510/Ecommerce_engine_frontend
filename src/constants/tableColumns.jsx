import { Link } from "react-router-dom";
import { formatCurrency } from "../utils/currency";

export const productColumns = [
  {
    key: "name",
    label: "Product",
    render: (row) => (
      <Link to={`/products/${row.id}`} className="font-bold text-slate-950 hover:text-brand-700">
        {row.name}
      </Link>
    )
  },
  { key: "brand", label: "Brand" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price", render: (row) => formatCurrency(row.price) },
  { key: "stock", label: "Stock" },
  { key: "seller", label: "Seller" }
];

export const sellerProductColumns = [
  ...productColumns,
  {
    key: "actions",
    label: "Actions",
    sortable: false,
    render: (row) => (
      <Link to={`/seller/products/${row.id}/edit`} className="font-bold text-brand-700">
        Edit
      </Link>
    )
  }
];

export const orderColumns = [
  { key: "id", label: "Order ID" },
  { key: "customer", label: "Customer" },
  { key: "items", label: "Items" },
  { key: "total", label: "Total", render: (row) => formatCurrency(row.total) },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" }
];

export const userColumns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status" }
];

export const categoryColumns = [
  { key: "name", label: "Category" },
  { key: "itemCount", label: "Products" },
  { key: "id", label: "Slug" }
];

export const couponColumns = [
  { key: "code", label: "Code" },
  { key: "discount", label: "Discount" },
  { key: "usage", label: "Usage" },
  { key: "status", label: "Status" }
];

export const auditColumns = [
  { key: "id", label: "Log ID" },
  { key: "actor", label: "Actor" },
  { key: "action", label: "Action" },
  { key: "status", label: "Status" }
];

export const inventoryColumns = [
  { key: "name", label: "Product" },
  { key: "stock", label: "Stock" },
  { key: "status", label: "Status" }
];
