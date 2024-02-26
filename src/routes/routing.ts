const PATH_PREFIX = process.env.REACT_APP_PATH_PREFIX;

export const Routing = {
  Login: `${PATH_PREFIX}/login`,
  NotFound: `${PATH_PREFIX}/not-found`,
  ForgotPassword: `${PATH_PREFIX}/forgot-password`,

  Dashboard: `${PATH_PREFIX}/dashboard`,

  Employee: `${PATH_PREFIX}/employee`,
  EmployeeDetail: `${PATH_PREFIX}/employee/:id?`,
  
  Orders: `${PATH_PREFIX}/orders`,
  OrderDetails: `${PATH_PREFIX}/orders/:id?`,
  Shop: `${PATH_PREFIX}/shop`,
  Route: `${PATH_PREFIX}/route`,
  Product: `${PATH_PREFIX}/product`,
  Company: `${PATH_PREFIX}/company`,
  SubCategory: `${PATH_PREFIX}/sub-category`,
  Category: `${PATH_PREFIX}/category`,
};
