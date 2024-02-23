import { Box, Button, Grid, IconButton, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';
import { Field, Formik } from 'formik';
import React from 'react'
import { FormikInput } from '../../shared/formik-fields';
import { IColumn, Pagination } from '../../models/base-type';
import { Digits } from '../../shared/enums/digits';
import { ORDER_BY_ASC, PAGINATION } from '../../shared/constants/pagination';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Routing } from '../../routes/routing';
import { debounce } from 'lodash';
import { TableRowsLoader, handlePageDetailChange } from '../../utils/commonFunctions';
import { PageActions } from '../../shared/enums/table-page-actions';
import TableFooter from '../../shared/components/TableFooter';
import DialogForm from '../../shared/components/DialogForm';
import ConfirmDialog from '../../shared/components/ConfirmDialog';
import messages from '../../shared/constants/messages';
import { IEmployeesModel } from '../../models/employee';
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye } from 'react-icons/ai'
import employeeService from '../../services/employee-service';
import EmployeeForm from './EmployeeForm';
import EmployeeDetail from './EmployeeDetail';

interface IEmployeeFilter {
  search: string;
}

const Employee: React.FC = () => {
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef(null);
  const employeeRef = React.useRef<IEmployeesModel>(null);
  const navigate = useNavigate();

  const [employees, setEmployees] = React.useState([]);
  const [employeeId, setEmployeeId] = React.useState(null);
  const [is_active, setIs_active] = React.useState(null);
  const [openDialog, setOpenDialog] = React.useState(false);
  const [openEmployeeDialog, setOpenEmployeeDialog] = React.useState(false);
  const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);
  const [openConfirmDialogDelete, setOpenConfirmDialogDelete] = React.useState(false);
  const [loader, setLoader] = React.useState(false);

  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);
  const handleConfirmDialogOpen = () => setOpenConfirmDialog(true);
  const handleConfirmDialogClose = () => setOpenConfirmDialog(false);
  const handleConfirmDialogOpenForDelete = () => setOpenConfirmDialogDelete(true);
  const handleConfirmDialogCloseForDelete = () => setOpenConfirmDialogDelete(false);

  const initialState: IEmployeeFilter = {
    search: '',
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'No.',
        data: 'index',
      },
      {
        name: 'Name',
        data: 'name',
      },
      {
        name: 'Mobile Number',
        data: 'phone',
      },
      {
        name: 'Designation',
        data: 'designation',
      },
      {
        name: 'Salary',
        data: 'salary',
      },
      {
        name: 'Action',
        data: 'action',
        className: 'text-center',
      },
    ],
    [],
  );

  React.useEffect(() => {
    (async function fetchEmployees() {
      getEmployees(formRef.current?.values || initialState);
    })();
    return () => {
      setEmployees([]);
    };
  }, []);

  console.log(loader);


  const getEmployees = async (filter: IEmployeeFilter) => {
    setLoader(true)
    await employeeService
      .getAllEmployees(
        filter?.search ? filter?.search : '',
        pageRef.current ? pageRef.current : null
      )
      .then((response) => {
        const { status } = response?.data;
        if (status) {
          totalCountRef.current = response?.data?.data?.total;
          const responseData = response?.data?.data?.results;
          const mapResponseToColumns = (res) => {
            return {
              id: res?.id,
              name: res?.name ? res?.name : '',
              address: res?.address ? res?.address : '',
              phone: res?.phone ? res?.phone : '',
              aadhar_card_number: res?.aadhar_card_number ? res?.aadhar_card_number : '',
              pan_card_number: res?.pan_card_number ? res?.pan_card_number : '',
              joining_date: res?.joining_date ? res?.joining_date : '',
              salary: res?.salary ? res?.salary : '',
              photo: res?.photo ? res?.photo : '',
              is_active: res?.is_active,
              designation: res?.designation ? res?.designation?.id : 0,
              designation_name: res?.designation ? res?.designation?.designation_name : '',
            };
          };
          const customResponse = responseData.map(mapResponseToColumns);
          setEmployees(customResponse);
          setLoader(false)
        } else {
          setEmployees([]);
        }
      })
      .catch((error: Error) => toast.error(error?.message));
  };

  const handleSetPageDetails = async (filter: IEmployeeFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await getEmployees(filter || initialState);
  };

  const handleAddClick = () => {
    employeeRef.current = null;
    handleDialogOpen();
  };

  const handleEditClick = (employee: IEmployeesModel) => {
    employeeRef.current = employee;
    handleDialogOpen();
  };

  const onEmployeeAdd = () => {
    handleDialogClose();
    getEmployees(formRef.current?.values || initialState);
  };

  const handleActiveDeactiveEmployeeClick = async (employee: IEmployeesModel) => {
    setEmployeeId(employee?.id);
    setIs_active(employee?.is_active);
    handleConfirmDialogOpen();
  };

  const handleActiveDeactiveEmployeeConfirm = () => {
    const requestbody = { is_active: !is_active }
    handleActiveDeactiveEmployee(employeeId, requestbody);
    setEmployeeId(null);
    handleConfirmDialogClose();
  };

  const handleActiveDeactiveEmployee = async (id: number, requestbody: any) => {
    await employeeService
      .activeDeactiveEmployee(id, requestbody)
      .then(async (response) => {
        if (response?.data?.status) {
          toast.success(response?.data?.message);
          getEmployees(formRef.current?.values || initialState);
        }
      })
      .catch((error: Error) => toast.error(error?.message));
  }

  const handleDeleteClick = (id: number) => {
    setEmployeeId(id);
    handleConfirmDialogOpenForDelete();
  };

  const handleDeleteConfirm = () => {
    handleEmployeeDelete(employeeId);
    setEmployeeId(null);
    handleConfirmDialogCloseForDelete();
  };

  const handleEmployeeDelete = async (id: number) => {
    await employeeService
      .deleteEmployee(id)
      .then(async (response) => {
        if (response?.data?.status) {
          getEmployees(formRef.current?.values || initialState);
          toast.success(response?.data?.message);
        }
      })
      .catch((error: Error) => toast.error(error?.message));
  };

  const handleViewClick = (id: number) => {
    // navigate(`${Routing.Employee}/${id}`)
    setOpenEmployeeDialog(true)
    setEmployeeId(id)

  };

  const debouncedResults = React.useMemo(() => {
    return debounce(getEmployees, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  return (
    <section>
      <div className='flex justify-between items-center w-full mb-4'>
        <p className='text-2xl'>Employees</p>
        <div className='flex justify-between items-center gap-4'>
          <Button variant="contained" color='primary' className='text-white outlinedBtn' onClick={handleAddClick}>
            Add
          </Button>
        </div>
      </div>

      <Box className="white-box p-5 rounded-xl bg-white">

        <Formik
          initialValues={initialState}
          onSubmit={(data) => {
            formRef.current = { values: data };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getEmployees(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getEmployees(initialState);
          }}
        >
          {(props) => {
            const { values, setFieldValue, handleSubmit, resetForm } = props;
            return (
              <form onSubmit={handleSubmit} noValidate>
                <Grid container spacing={2} className="mb-4" >
                  <Grid item lg={3} md={5} sm={5} xs={12}>
                    <Field
                      placeholder="Search by Name"
                      name="search"
                      value={values?.search}
                      onChange={(event) => {
                        const { value } = event?.target;
                        setFieldValue('search', value);
                        const values = formRef.current?.values
                          ? formRef.current.values
                          : initialState;
                        formRef.current = {
                          values: { ...values, search: value },
                        };
                        debouncedResults(formRef.current?.values);
                      }}
                      component={FormikInput}
                    />
                  </Grid>
                  <Grid item sm='auto' xs={12} className="inner-form">
                    <Grid container spacing={3}>
                      <Grid item>
                        <Button
                          size="medium"
                          variant="contained"
                          disableElevation
                          type="reset"
                          onClick={() => {
                            resetForm();
                          }}
                          className="outlinedBtn"
                        >
                          Clear
                        </Button>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </form>
            );
          }}
        </Formik>

        <TableContainer className="mb-2">
          <Table className='main-table'>
            <TableHead>
              <TableRow>
                {columns.map(
                  (column: IColumn) => (
                    <TableCell
                      key={column?.data}
                      width={column?.width}
                      className={column?.className}
                      sx={{ minWidth: column?.width }}
                      sortDirection={
                        column?.orderable && pageRef.current?.sort_by === column?.data
                          ? pageRef.current?.sort
                          : false
                      }
                    >
                      {column?.orderable && employees?.length > 1 ? (
                        <TableSortLabel
                          active={pageRef.current?.sort_by === column?.data}
                          direction={
                            pageRef.current?.sort_by === column?.data
                              ? pageRef.current?.sort
                              : ORDER_BY_ASC
                          }
                          onClick={() =>
                            handleSetPageDetails(
                              formRef.current?.values,
                              handlePageDetailChange(
                                PageActions.OrderDetailChange,
                                column?.data,
                                pageRef?.current
                              )
                            )
                          }
                        >
                          {column?.name}
                        </TableSortLabel>
                      ) : (
                        <>{column?.name}</>
                      )}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {
                loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> :
                  employees?.length > 0 ? (
                    employees?.map((employee: IEmployeesModel, index: number) => (
                      <TableRow key={index} className="table-row" >
                        <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                        <TableCell className='capitalize'>{employee?.name ?? ''}</TableCell>
                        <TableCell>{employee?.phone ?? ''}</TableCell>
                        <TableCell className='capitalize'>{employee?.designation_name ?? ''}</TableCell>
                        <TableCell>{employee?.salary ?? ''}</TableCell>
                        <TableCell className="text-center w-[230px]">
                          <Switch
                            className='mr-2'
                            checked={employee?.is_active || false}
                            onClick={() => handleActiveDeactiveEmployeeClick(employee)}
                          />
                          <IconButton
                            size="medium"
                            edge="start"
                            disableFocusRipple
                            onClick={() => handleEditClick(employee)}
                          >
                            <AiOutlineEdit color="#209563" />
                          </IconButton>
                          <IconButton
                            size="medium"
                            edge="start"
                            disableFocusRipple
                            onClick={() => handleDeleteClick(employee?.id)}
                          >
                            <AiOutlineDelete color="#c34a41" />
                          </IconButton>
                          <IconButton
                            size="medium"
                            edge="start"
                            disableFocusRipple
                            onClick={() => handleViewClick(employee?.id)}
                          >
                            <AiOutlineEye color="#6f7983" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} className="noRecordFound">No Data Found</TableCell>
                    </TableRow>
                  )}
            </TableBody>
          </Table>
        </TableContainer>

        <TableFooter
          page={pageRef.current?.page}
          totalCount={totalCountRef.current}
          rowsPerPage={pageRef.current?.limit}
          onPageChange={(page) =>
            handleSetPageDetails(
              formRef.current?.values && formRef.current?.values,
              handlePageDetailChange(
                PageActions.PageChange,
                page,
                pageRef.current
              )
            )
          }
          onRowsPerPageChange={(rowsPerPage) =>
            handleSetPageDetails(
              formRef.current?.values && formRef.current?.values,
              handlePageDetailChange(
                PageActions.RowsPerPageChange,
                rowsPerPage,
                pageRef.current
              )
            )
          }
        />
      </Box>

      <DialogForm
        scroll='body'
        maxWidth="sm"
        paperProps={{
          style: {
            maxWidth: 600,
            width: 600
          }
        }}
        title={`${employeeRef.current?.id ? 'Update' : 'Add'} Employee`}
        openDialog={openDialog}
        handleDialogClose={handleDialogClose}
        bodyContent={
          <EmployeeForm
            employee={employeeRef.current}
            onEmployeeAdd={onEmployeeAdd}
            handleDialogClose={handleDialogClose}
          />
        }
      />

      <DialogForm
        scroll='body'
        maxWidth="sm"
        paperProps={{
          style: {
            maxWidth: 600,
            width: 600
          }
        }}
        title={`Employee Details`}
        openDialog={openEmployeeDialog}
        handleDialogClose={() => setOpenEmployeeDialog(false)}
        bodyContent={
          <EmployeeDetail
            setOpenEmployeeDialog={setOpenEmployeeDialog}
            employeeId={employeeId}
          />
        }
      />

      <ConfirmDialog
        title="Active/DeActive Employee"
        maxWidth="sm"
        openDialog={openConfirmDialog}
        handleDialogClose={handleConfirmDialogClose}
        message={messages.EmployeeActiveDeActiveMsg}
        handleSuccess={handleActiveDeactiveEmployeeConfirm}
      />

      <ConfirmDialog
        title="Delete Employee"
        maxWidth="sm"
        openDialog={openConfirmDialogDelete}
        handleDialogClose={handleConfirmDialogCloseForDelete}
        message={messages.EmployeeDeleteMsg}
        handleSuccess={handleDeleteConfirm}
      />
    </section>
  )
}

export default Employee
