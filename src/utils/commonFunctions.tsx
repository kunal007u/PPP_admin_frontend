import { Pagination } from "../models/base-type";
import { ORDER_BY_ASC, ORDER_BY_DESC } from "../shared/constants/pagination";
import { Digits } from "../shared/enums/digits";
import { PageActions } from "../shared/enums/table-page-actions";
import { camelCase } from 'lodash';
// import { IApplicationState } from "../store/state/app-state";
// import store from "../store/store";
// import accountService from "../services/account-service";
// import { Routing } from "../routes/routing";
// import messages from "../shared/constants/messages";
// import { toast } from "react-toastify";
// import { adminLogout } from "../store/slices/authSlice";
import { TableCell, TableRow, Skeleton } from '@mui/material';



// table skeleton
export const TableRowsLoader = ({ rowsNum = 5, columnsNum = 1 }) => {
  const renderSkeletonCells = () => {
    const skeletonCells: JSX.Element[] = [];
    for (let i = 1; i < columnsNum; i++) {
      skeletonCells.push(
        <TableCell key={i} >
          <Skeleton animation="wave" variant="text" />
        </TableCell>
      );
    }
    return skeletonCells;
  };

  return (
    <>
      {
        [...Array(rowsNum)].map((_, index) => (
          <TableRow key={index} >
            <TableCell component={"th" as any} scope="row" >
              <Skeleton animation="wave" variant="text" />
            </TableCell>
            {renderSkeletonCells()}
          </TableRow>
        ))
      }
    </>
  );
};

export const stringIsNumber = (value) => isNaN(Number(value)) === false;

// Turn payload into patch Api payload
export const generatePayload = (formData, originalData) => {
  const payload: any = {};
  for (const key in formData) {
    if (formData[key] !== originalData[key]) {
      payload[key] = originalData[key];
    }
  }
  return payload;
};

// Turn enum into array
export const enumToArray = (enumeration) => {
  return Object.keys(enumeration)
    .filter(stringIsNumber)
    .map((key) => enumeration[key]);
};

// Turn api response into camelizeKeys response
export const camelizeKeys = (obj) => {
  if (Array.isArray(obj)) {
    return obj.map((v) => camelizeKeys(v));
  } else if (obj != null && obj.constructor === Object) {
    return Object.keys(obj).reduce(
      (result, key) => ({
        ...result,
        [camelCase(key)]: camelizeKeys(obj[key]),
      }),
      {},
    );
  }
  return obj;
};

export const handlePageDetailChange = (action: any, value: any, pageDetails: Pagination) => {
  let pageDetail: Pagination = pageDetails;

  switch (action) {
    case PageActions.OrderDetailChange: {
      const isAsc = pageDetail.sort_by === value && pageDetail.sort === ORDER_BY_ASC;
      pageDetail = {
        ...pageDetail,
        sort: isAsc ? ORDER_BY_DESC : ORDER_BY_ASC,
        sort_by: value,
      };
      break;
    }
    case PageActions.PageChange: {
      pageDetail = {
        ...pageDetail,
        page: value,
        // offset: (value - 1) * pageDetail?.limit,
      };
      break;
    }
    case PageActions.RowsPerPageChange: {
      pageDetail = {
        ...pageDetail,
        page: Digits.One,
        limit: value,
        // offset: Digits.Zero,
      };
      break;
    }
  }
  return pageDetail;
};

export const handleCheckboxClick = (event, id, selected) => {
  const selectedIndex = selected.indexOf(id);
  let newSelected = [];

  if (selectedIndex === -1) {
    newSelected = newSelected.concat(selected, id);
  } else if (selectedIndex === 0) {
    newSelected = newSelected.concat(selected.slice(1));
  } else if (selectedIndex === selected.length - 1) {
    newSelected = newSelected.concat(selected.slice(0, -1));
  } else if (selectedIndex > 0) {
    newSelected = newSelected.concat(
      selected.slice(0, selectedIndex),
      selected.slice(selectedIndex + 1)
    );
  }

  return newSelected;
};

export const getBaseURL = (url: string) => {
  return url + "/";
};

export const toFixed = (value: number, decimals = 2) => {
  value = Number(Math.round(Number(value + "e" + decimals)) + "e-" + decimals);
  return value?.toFixed(decimals);
};

export const isSameArray = (array1, array2, key: string) => {
  let i,
    isSameArray = false;
  for (i = 0; i < array2?.length; i++) {
    if (array1.includes(array2[i]?.[key])) {
      isSameArray = true;
    } else {
      isSameArray = false;
      break;
    }
  }
  return isSameArray;
};

export const sumOfNumber = (num) => {
  var total = 0;
  total += Math.floor(num / 100);
  total += Math.floor((num % 100) / 10);
  total += num % 10;

  var lastDigit = total % 10;

  return lastDigit;
};


// export const getModulePermission = async (moduleName: string) => {
//   const dispatch = store.dispatch
//   const storeData: IApplicationState = store.getState();

//   const findModulePermission = (permissions: any[]) => {
//     for (const permission of permissions) {
//       if (permission.module === moduleName) {
//         return permission;
//       } else if (permission.childs?.length > 0) {
//         const subPermission = findModulePermission(permission.childs);
//         if (subPermission) {
//           return subPermission;
//         }
//       }
//     }
//     return null;
//   };

//   const route = findModulePermission(storeData?.UserData?.permissions);
//   if (route?.id) {
//     const response = await accountService.routePermission(route?.id);
//     if (!response?.data?.data?.canRead) {
//       window.open(Routing.Login, '_self');
//       toast.error(messages.AccessDenied);
//       dispatch(adminLogout())
//       return null;
//     } else {
//       return response?.data?.data;
//     }
//   } else return null;
// };


export const sumGetLastDigit = (value) => {
  if (value == null) {
    return null;
  } else {
    return (
      value
        .toString()
        .split('')
        .map(Number)
        .reduce(function (a, b) {
          return a + b;
        }, 0) % 10
    );
  }
}


export function formatLargeNumber(number) {
  var SI_SYMBOL = ["", "k", "M", "G", "T", "P", "E"];

  if (Math.abs(number) > 9999) {
    var tier = Math.floor(Math.log10(Math.abs(number)) / 3);
    var suffix = SI_SYMBOL[tier] || SI_SYMBOL[SI_SYMBOL.length - 1];

    var scale = Math.pow(10, tier * 3);
    var scaled = number / scale;

    return scaled.toFixed(1) + suffix;
  } else {
    return number.toString();
  }
}

