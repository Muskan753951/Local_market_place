import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import VendorLayout from "./layouts/VendorLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/customer/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedRoute from "./pages/auth/ProtectedRoute";
import Products from "./pages/customer/Products";
import ProductDetails from "./pages/customer/ProductDetails";
import StoreDetails from "./pages/customer/StoreDetails";
import Cart from "./pages/customer/Cart";
import Stores from "./pages/customer/Stores";
import Checkout from "./pages/customer/Checkout";
import Orders from "./pages/customer/Orders";
import Profile from "./pages/customer/Profile";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import CreateStore from "./pages/vendor/CreateStore";
import MyStore from "./pages/vendor/MyStore";
import UpdateStore from "./pages/vendor/UpdateStore";
import CreateProduct from "./pages/vendor/CreateProduct";
import MyProducts from "./pages/vendor/MyProducts";
import UpdateProduct from "./pages/vendor/UpdateProduct";
import VendorOrders from "./pages/vendor/VendorOrders";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CategoryCRUD from "./pages/admin/CategoryCRUD";
import VendorApproval from "./pages/admin/VendorApproval";
import ManageProducts from "./pages/admin/ManageProducts";
import ManageStores from "./pages/admin/ManageStores";
import ManageUsers from "./pages/admin/ManageUsers";
import AdminOrders from "./pages/admin/AdminOrders";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route index element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/store/:id" element={<StoreDetails />} />
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      </Route>

      <Route path="/vendor" element={<ProtectedRoute role="vendor"><VendorLayout /></ProtectedRoute>}>
        <Route index element={<VendorDashboard />} />
        <Route path="create-store" element={<CreateStore />} />
        <Route path="my-store" element={<MyStore />} />
        <Route path="update-store" element={<UpdateStore />} />
        <Route path="create-product" element={<CreateProduct />} />
        <Route path="my-products" element={<MyProducts />} />
        <Route path="update-product/:id" element={<UpdateProduct />} />
        <Route path="orders" element={<VendorOrders />} />
      </Route>

      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="categories" element={<CategoryCRUD />} />
        <Route path="vendor-approval" element={<VendorApproval />} />
        <Route path="manage-products" element={<ManageProducts />} />
        <Route path="manage-stores" element={<ManageStores />} />
        <Route path="manage-users" element={<ManageUsers />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
