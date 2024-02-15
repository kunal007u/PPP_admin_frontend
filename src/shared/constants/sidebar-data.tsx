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
    icon: "Dashboard",
  },
  {
    module: Modules.Employee,
    route: Routing.Employee,
    name: "Employee",
    icon: "Employee",
  },
  {
    module: Modules.Orders,
    route: Routing.Orders,
    name: "Orders",
    icon: "Orders",
  },
  {
    module: Modules.Shop,
    route: Routing.Shop,
    name: "Shop",
    icon: "Shop",
  },
  {
    module: Modules.Route,
    route: Routing.Route,
    name: "Route",
    icon: "Route",
  },
  {
    module: Modules.Product,
    route: Routing.Product,
    name: "Product",
    icon: "Product",
  },
  {
    module: Modules.Company,
    route: Routing.Company,
    name: "Company",
    icon: "Company",
  },
  {
    module: Modules.SubCategory,
    route: Routing.SubCategory,
    name: "Sub Category",
    icon: "SubCategory",
  },
  {
    module: Modules.Category,
    route: Routing.Category,
    name: "Category",
    icon: "Category",
  },
];

