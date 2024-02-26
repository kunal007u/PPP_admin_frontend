import React, { lazy } from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Routing } from "./routing";
import ProtectedRoute from "./ProtectedRoute";


const PublicLayout = lazy(() => import("../layout/PublicLayout"));
const MainLayout = lazy(() => import("../layout/MainLayout"));
const NotFound = lazy(() => import("../layout/NotFound"));

const Login = lazy(() => import("../pages/Account/Login"));
const ForgotPassword = lazy(() => import("../pages/Account/ForgotPassword"));

const Dashboard = lazy(() => import("../pages/Dashboard/Dashboard"));
const Employee = lazy(() => import("../pages/Employee/Employee"));
const EmployeeDetail = lazy(() => import("../pages/Employee/EmployeeDetail"));
const Orders = lazy(() => import("../pages/Orders/Orders"));
const OrderDetails = lazy(() => import("../pages/Orders/OrderDetails"));
const Shop = lazy(() => import("../pages/Shop/Shop"));
const Route = lazy(() => import("../pages/Route/Route"));
const Product = lazy(() => import("../pages/Product/Product"));
const Company = lazy(() => import("../pages/Company/Company"));
const SubCategory = lazy(() => import("../pages/SubCategory/SubCategory"));
const Category = lazy(() => import("../pages/Category/Category"));


const privateRoute = (Element: any, props?: any) => {
  return <ProtectedRoute element={props ? <Element {...props} /> : <Element />} />;
};

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={Routing.Login} />,
  },
  {
    path: Routing.Login,
    element: (<PublicLayout><Login /></PublicLayout>),
  },
  {
    path: Routing.ForgotPassword,
    element: (<PublicLayout><ForgotPassword /></PublicLayout>),
  },
  {
    path: Routing.NotFound,
    element: (<PublicLayout><NotFound /></PublicLayout>),
  },
  {
    path: Routing.Dashboard,
    element: <MainLayout>{privateRoute(Dashboard)}</MainLayout>,
  },
  {
    path: Routing.Employee,
    element: <MainLayout>{privateRoute(Employee)}</MainLayout>,
  },
  {
    path: Routing.EmployeeDetail,
    element: <MainLayout>{privateRoute(EmployeeDetail)}</MainLayout>,
  },
  {
    path: Routing.Orders,
    element: <MainLayout>{privateRoute(Orders)}</MainLayout>,
  },
  {
    path: Routing.OrderDetails,
    element: <MainLayout>{privateRoute(OrderDetails)}</MainLayout>,
  },
  {
    path: Routing.Shop,
    element: <MainLayout>{privateRoute(Shop)}</MainLayout>,
  },
  {
    path: Routing.Route,
    element: <MainLayout>{privateRoute(Route)}</MainLayout>,
  },
  {
    path: Routing.Product,
    element: <MainLayout>{privateRoute(Product)}</MainLayout>,
  },
  {
    path: Routing.Company,
    element: <MainLayout>{privateRoute(Company)}</MainLayout>,
  },
  {
    path: Routing.SubCategory,
    element: <MainLayout>{privateRoute(SubCategory)}</MainLayout>,
  },
  {
    path: Routing.Category,
    element: <MainLayout>{privateRoute(Category)}</MainLayout>,
  },
]);

const AppRouting = () => {
  return <RouterProvider router={routes} />;
};

export default AppRouting;
