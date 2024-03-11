import { Box, Button, Grid, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';
import { Field, Formik } from 'formik';
import React from 'react'
import { FormikInput } from '../../shared/formik-fields';
import { IColumn, Pagination } from '../../models/base-type';
import { Digits } from '../../shared/enums/digits';
import { ORDER_BY_ASC, PAGINATION } from '../../shared/constants/pagination';
import { toast } from 'react-toastify';
import { debounce } from 'lodash';
import { TableRowsLoader, handlePageDetailChange } from '../../utils/commonFunctions';
import { PageActions } from '../../shared/enums/table-page-actions';
import TableFooter from '../../shared/components/TableFooter';
import { AiOutlineEye } from 'react-icons/ai'
import { IOrderModel } from '../../models/order';
import { useNavigate } from 'react-router-dom';
import { Routing } from '../../routes/routing';
import orderService from '../../services/order-service';
import { renderOrderStatus } from '../../shared/components/RenderStatus';

interface IOrderFilter {
    search: string;
}

const Orders: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const navigate = useNavigate();

    const [orders, setOrders] = React.useState([]);
    const [loader, setLoader] = React.useState(false);

    const initialState: IOrderFilter = {
        search: '',
    };

    const columns: Array<IColumn> = React.useMemo(
        () => [
            {
                name: 'No.',
                data: 'index',
            },
            {
                name: 'Amount',
                data: 'amount',
            },
            {
                name: 'Shop',
                data: 'shopName',
            },
            {
                name: 'SalesMan',
                data: 'salesmanName',
            },
            {
                name: 'Bill_NO',
                data: 'billNo',
            },
            {
                name: 'Status',
                data: 'status',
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
        (async function fetchOrders() {
            getOrders(formRef.current?.values || initialState);
        })();
        return () => {
            setOrders([]);
        };
    }, []);

    const getOrders = async (filter: IOrderFilter) => {
        setLoader(true);
        await orderService
            .getAllOrders(
                filter?.search ? filter?.search : '',
                pageRef.current ? pageRef.current : null
            )
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    setLoader(false);
                    totalCountRef.current = response?.data?.data?.total;
                    const responseData = response?.data?.data?.results;
                    const mapResponseToColumns = (res) => {
                        return {
                            id: res?.id,
                            bill_no: res?.bill_no ?? null,
                            order_products: res?.order_products ?? null,
                            amount: res?.amount ?? 0,
                            status: res?.status ? renderOrderStatus(res?.status) : null,
                            salesman: res?.salesman ? res?.salesman : null,
                            shop: res?.shop ?? null,
                        };
                    };
                    const customResponse = responseData.map(mapResponseToColumns);
                    setOrders(customResponse);
                } else {
                    setOrders([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: IOrderFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getOrders(filter || initialState);
    };

    const handleViewClick = (id: number) => {
        navigate(`${Routing.Orders}/${id}`)
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getOrders, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Orders</p>
            </div>

            <Box className="white-box p-5 rounded-xl bg-white">

                <Formik
                    initialValues={initialState}
                    onSubmit={(data) => {
                        formRef.current = { values: data };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getOrders(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getOrders(initialState);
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
                                            {column?.orderable && orders?.length > 1 ? (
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
                            {loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> : orders?.length > 0 ? (
                                orders?.map((order: IOrderModel, index: number) => {

                                    return (
                                        <TableRow key={index} className="table-row" >
                                            <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                            <TableCell className='capitalize'>{order?.amount ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{order?.shop?.shop_name ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{order?.salesman?.name ?? ''}</TableCell>
                                            <TableCell className='capitalize '>{order?.bill_no ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{order?.status ?? ''}</TableCell>
                                            <TableCell className="text-center w-[230px]">
                                                <IconButton
                                                    size="medium"
                                                    edge="start"
                                                    disableFocusRipple
                                                    onClick={() => handleViewClick(order?.id)}
                                                >
                                                    <AiOutlineEye color="#6f7983" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>

                                    )
                                })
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

export default Orders
