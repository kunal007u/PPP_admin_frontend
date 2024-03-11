import { Box, Button, Grid, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';
import { Field, Formik } from 'formik';
import { debounce } from 'lodash';
import React from 'react';
import { toast } from 'react-toastify';
import { IColumn, Pagination } from '../../models/base-type';
import { IDesignationModel } from '../../models/designation';
import designationService from '../../services/designation-service';
import TableFooter from '../../shared/components/TableFooter';
import { ORDER_BY_ASC, PAGINATION } from '../../shared/constants/pagination';
import { Digits } from '../../shared/enums/digits';
import { PageActions } from '../../shared/enums/table-page-actions';
import { FormikInput } from '../../shared/formik-fields';
import { TableRowsLoader, handlePageDetailChange } from '../../utils/commonFunctions';
import { AiOutlineDelete, AiOutlineEdit } from 'react-icons/ai';

interface IDesignationFilter {
  search: string;
}

const Designation: React.FC = () => {
  const totalCountRef = React.useRef(Digits.One);
  const pageRef = React.useRef<Pagination>(PAGINATION);
  const formRef = React.useRef(null);

  const [designations, setDesignations] = React.useState([]);
  const [loader, setLoader] = React.useState(false);

  const initialState: IDesignationFilter = {
    search: '',
  };

  const columns: Array<IColumn> = React.useMemo(
    () => [
      {
        name: 'No.',
        data: 'index',
      },
      {
        name: 'Designation',
        data: 'designation',
      },
      {
        name: 'Description',
        data: 'description',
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
    (async function fetchDesignations() {
      getDesignations(formRef.current?.values || initialState);
    })();
    return () => {
      setDesignations([]);
    };
  }, []);

  const getDesignations = async (filter: IDesignationFilter) => {
    setLoader(true);
    await designationService
      .getAllDesignations(
        filter?.search ? filter?.search : '',
        pageRef.current ? pageRef.current : null
      )
      .then((response) => {
        const { status } = response?.data;
        if (status) {
          setLoader(false);
          totalCountRef.current = response?.data?.data?.total;
          const responseData = response?.data?.data?.results;
          setDesignations(responseData);
        } else {
          setDesignations([]);
        }
      })
      .catch((error: Error) => toast.error(error?.message));
  };

  const handleSetPageDetails = async (filter: IDesignationFilter, pageDetail: Pagination) => {
    pageRef.current = pageDetail;
    await getDesignations(filter || initialState);
  };

  const debouncedResults = React.useMemo(() => {
    return debounce(getDesignations, 300);
  }, []);

  React.useEffect(() => {
    return () => {
      debouncedResults.cancel();
    };
  });

  const handleEditClick = (designation: IDesignationModel) => {
    console.log(designation);
  }   

  const handleDeleteClick = (id: string) => {
    console.log(id);
  }

  return (
    <section>
      <div className='flex justify-between items-center w-full mb-4'>
        <p className='text-2xl'>Designations</p>
      </div>

      <Box className="white-box p-5 rounded-xl bg-white">

        <Formik
          initialValues={initialState}
          onSubmit={(data) => {
            formRef.current = { values: data };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getDesignations(data);
          }}
          enableReinitialize
          onReset={() => {
            formRef.current = { values: null };
            pageRef.current = { ...pageRef.current, page: Digits.One };
            getDesignations(initialState);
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
                      {column?.orderable && designations?.length > 1 ? (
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
              {loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> : designations?.length > 0 ? (
                designations?.map((designation: IDesignationModel, index: number) => (
                  <TableRow key={index} className="table-row" >
                    <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                    <TableCell className='capitalize'>{designation?.designation_name ?? ''}</TableCell>
                    <TableCell className='capitalize'>{designation?.description ?? ''}</TableCell>
                    <TableCell className="text-center w-[230px]">

                      <IconButton
                        size="medium"
                        edge="start"
                        disableFocusRipple
                        onClick={() => handleEditClick(designation)}
                      >
                        <AiOutlineEdit color="#209563" />
                      </IconButton>
                      <IconButton
                        size="medium"
                        edge="start"
                        disableFocusRipple
                        onClick={() => handleDeleteClick(String(designation?.id))}
                      >
                        <AiOutlineDelete color="#c34a41" />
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

    </section>
  )
}

export default Designation
