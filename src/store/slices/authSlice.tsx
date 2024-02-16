import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuthState } from "../state/app-state";
import { ILoginResponseModel } from "../../models/account";
import { IRoutesModel } from "../../models/routes";
import { ISidebarData, sidebarRoutes } from "../../shared/constants/sidebar-data";

const initialState: IAuthState = {
  id: null,
  name: "",
  phone: "",
  designation: "",
  photo: "",
  is_active: true,
  token: '',
  permissions: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    adminLogin: (state, action: PayloadAction<ILoginResponseModel>) => {
      state.id = action.payload?.id;
      state.name = action.payload?.name;
      state.phone = action.payload?.phone;
      state.designation = action.payload?.designation?.designation_name;
      state.photo = action.payload?.photo;
      state.is_active = action.payload?.is_active;
      state.token = action.payload?.token?.access;
    },

    adminLogout: () => initialState,

    updatePermission: (state, action: PayloadAction<IRoutesModel[]>) => {
      const permissions = action.payload?.sort((a, b) => (a?.priority > b?.priority ? 1 : -1));
      const newPermission: ISidebarData[] = permissions?.map((route) => {
        const module = sidebarRoutes?.find((x) => x?.module === route?.route_name);
        // if (route?.childRoute?.length > 0) {
        //   const childRoutes = route?.childRoute?.sort((a, b) => (a?.priority > b?.priority ? 1 : -1));
        //   return {
        //     ...module,
        //     id: route?.id,
        //       childs: childRoutes
        //         ?.map((routeChild) => {
        //           const child = sidebarRoutes?.find((x) => x?.module === routeChild?.route_name);
        //           if (routeChild?.childRoute?.length > 0) {
        //             const subChildRoutes = routeChild?.childRoute?.sort((a, b) => (a?.priority > b?.priority ? 1 : -1));
        //             return {
        //               ...child,
        //               id: routeChild?.id,
        //               childs: subChildRoutes
        //                 ?.map((subRouteChild) => {
        //                   const child = sidebarRoutes?.find((x) => x?.module === subRouteChild?.route_name);
        //                   if (child?.name) {
        //                     return { id: subRouteChild?.id, ...child };
        //                   }
        //                 })
        //                 .filter((x) => !!x?.name),
        //             }
        //           }
        //           if (child?.name) {
        //             return { id: routeChild?.id, ...child };
        //           }
        //         })
        //         .filter((x) => !!x?.name),
        //   };
        // } else {
        return { id: route?.id, ...module };
        // }
      });
      state.permissions = newPermission?.filter((x) => !!x?.name) || [];
    },
  },
});

export const { adminLogin, adminLogout, updatePermission } = authSlice.actions;

export default authSlice.reducer;
