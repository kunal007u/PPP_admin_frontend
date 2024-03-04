import images from "../../assets/images";
import { Routing } from "../../routes/routing";
import { Modules } from "../enums/modules";

export interface ISidebarData {
  id?: number;
  module?: string;
  route: string;
  name: string;
  icon?: string;
  childs?: ISidebarData[];
}

export const sidebarRoutes: ISidebarData[] = [
  {
    module: Modules.Dashboard,
    route: Routing.Dashboard,
    name: "Dashboard",
    icon: images?.IcDashboard,
  },
  {
    module: Modules.Employee,
    route: Routing.Employee,
    name: "Employee",
    icon: images?.IcEmployee,
  },
  {
    module: Modules.Orders,
    route: Routing.Orders,
    name: "Orders",
    icon: images?.IcOrder,
  },
  {
    module: Modules.Shop,
    route: Routing.Shop,
    name: "Shop",
    icon: images?.IcShop,
  },
  {
    module: Modules.Route,
    route: Routing.Route,
    name: "Route",
    icon: images?.IcRoute,
  },
  {
    module: Modules.Product,
    route: Routing.Product,
    name: "Product",
    icon: images?.IcProduct,
  },
  {
    module: Modules.Company,
    route: Routing.Company,
    name: "Company",
    icon: images?.IcCompany,
  },
  {
    module: Modules.SubCategory,
    route: Routing.SubCategory,
    name: "Sub Category",
    icon: images?.IcSubCatagory,
  },
  {
    module: Modules.Category,
    route: Routing.Category,
    name: "Category",
    icon: images?.IcCatagory,
  },
  {
    module: Modules.Designation,
    route: Routing.Designation,
    name: "Designation",
    icon: images?.IcDesignation,
  },
];

