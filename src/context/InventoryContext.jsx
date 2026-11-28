import { createContext, useContext, useMemo, useState } from "react";
import { readStorage, writeStorage } from "../services/storage";

const InventoryContext = createContext(null);
const initialProducts = [
  { id: 1, name: 'PVC Pipe 1/2"', sku: "PIP-001", category: "Pipes", supplier: "ABC Hardware", qty: 50, price: 85, minimum: 10 },
  { id: 2, name: 'GI Pipe 1"', sku: "PIP-002", category: "Pipes", supplier: "ABC Hardware", qty: 25, price: 250, minimum: 8 },
  { id: 3, name: "Elbow Fitting", sku: "FIT-001", category: "Fittings", supplier: "BuildPro Supply", qty: 100, price: 12, minimum: 20 },
  { id: 4, name: "Flexible Hose", sku: "HOS-001", category: "Hoses", supplier: "BuildPro Supply", qty: 15, price: 95, minimum: 10 },
  { id: 5, name: "Concrete Nails 2in", sku: "FAS-001", category: "Fasteners", supplier: "ABC Hardware", qty: 7, price: 48, minimum: 10 }
];

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState(() => readStorage("products", initialProducts));
  const [transactions, setTransactions] = useState(() => readStorage("transactions", []));
  const [categories, setCategoriesState] = useState(() => readStorage("categories", ["Pipes", "Fittings", "Hoses", "Fasteners", "Valves", "Tools"]));
  const [suppliers, setSuppliersState] = useState(() => readStorage("suppliers", ["ABC Hardware", "BuildPro Supply"]));
  const [users, setUsersState] = useState(() => readStorage("users", [{ id: 1, name: "Administrator", email: "admin@example.com", role: "Admin" }]));

  function saveProducts(next) { setProducts(next); writeStorage("products", next); }
  function saveTransactions(next) { setTransactions(next); writeStorage("transactions", next); }
  function addProduct(product) {
    saveProducts([...products, { ...product, id: Date.now(), qty: Number(product.qty), price: Number(product.price), minimum: Number(product.minimum) }]);
  }
  function updateProduct(product) {
    saveProducts(products.map(item => item.id === product.id ? { ...product, qty: Number(product.qty), price: Number(product.price), minimum: Number(product.minimum) } : item));
  }
  function deleteProduct(id) { saveProducts(products.filter(item => item.id !== id)); }
  function moveStock(productId, type, quantity, note = "") {
    const amount = Number(quantity);
    const product = products.find(item => item.id === Number(productId));
    if (!product || !Number.isFinite(amount) || amount < 1) throw new Error("Select a product and enter a valid quantity.");
    if (type === "Stock Out" && amount > product.qty) throw new Error("Not enough stock available.");
    saveProducts(products.map(item => item.id === product.id ? { ...item, qty: item.qty + (type === "Stock In" ? amount : -amount) } : item));
    saveTransactions([{ id: Date.now(), productId: product.id, product: product.name, type, qty: amount, note, date: new Date().toLocaleString() }, ...transactions]);
  }
  function setCategories(value) { setCategoriesState(value); writeStorage("categories", value); }
  function setSuppliers(value) { setSuppliersState(value); writeStorage("suppliers", value); }
  function setUsers(value) { setUsersState(value); writeStorage("users", value); }

  const value = useMemo(() => ({ products, transactions, categories, suppliers, users, addProduct, updateProduct, deleteProduct, moveStock, setCategories, setSuppliers, setUsers }), [products, transactions, categories, suppliers, users]);
  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}
export function useInventory() { return useContext(InventoryContext); }
