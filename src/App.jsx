import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import AddProduct from "./pages/AddProduct";
import Categories from "./pages/Categories";
import Suppliers from "./pages/Suppliers";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";
import StockHistory from "./pages/StockHistory";
import Users from "./pages/Users";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

export default function App() {
  return <Routes>
    <Route element={<AuthLayout />}><Route path="/login" element={<Login />} /></Route>
    <Route element={<ProtectedRoute />}><Route element={<MainLayout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/inventory" element={<Inventory />} />
      <Route path="/inventory/add" element={<AddProduct />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/suppliers" element={<Suppliers />} />
      <Route path="/stock-in" element={<StockIn />} />
      <Route path="/stock-out" element={<StockOut />} />
      <Route path="/stock-history" element={<StockHistory />} />
      <Route path="/users" element={<Users />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/settings" element={<Settings />} />
    </Route></Route>
    <Route path="/404" element={<NotFound />} />
    <Route path="*" element={<Navigate to="/404" replace />} />
  </Routes>;
}
