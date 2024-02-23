import { Box, Button, Grid, IconButton, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';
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
import DialogForm from '../../shared/components/DialogForm';
import ConfirmDialog from '../../shared/components/ConfirmDialog';
import messages from '../../shared/constants/messages';
import { AiOutlineDelete, AiOutlineEdit, AiOutlineEye } from 'react-icons/ai'
import { IRouteModel } from '../../models/route';
import routeService from '../../services/route-service';
import RouteForm from './RouteForm';
import Map from '../../shared/components/Map';

interface IRouteFilter {
    search: string;
}

const Route: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const routeRef = React.useRef<IRouteModel>(null);

    const [routes, setRoutes] = React.useState([]);
    const [routeId, setRouteId] = React.useState(null);
    const [is_active, setIs_active] = React.useState(null);
    const [openDialog, setOpenDialog] = React.useState(false);
    const [mapOpenDialog, setMapOpenDialog] = React.useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);
    const [openConfirmDialogDelete, setOpenConfirmDialogDelete] = React.useState(false);
    const [loader, setLoader] = React.useState(false);

    const handleDialogOpen = () => setOpenDialog(true);
    const handleDialogClose = () => setOpenDialog(false);
    const handleMapDialogOpen = () => setMapOpenDialog(true);
    const handleMapDialogClose = () => setMapOpenDialog(false);
    const handleConfirmDialogOpen = () => setOpenConfirmDialog(true);
    const handleConfirmDialogClose = () => setOpenConfirmDialog(false);
    const handleConfirmDialogOpenForDelete = () => setOpenConfirmDialogDelete(true);
    const handleConfirmDialogCloseForDelete = () => setOpenConfirmDialogDelete(false);

    const initialState: IRouteFilter = {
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
                data: 'routeName',
            },
            {
                name: 'Route',
                data: 'route',
            },
            {
                name: 'Total Distance',
                data: 'total_distance',
            },
            {
                name: 'Total Shops',
                data: 'total_shops',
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
        (async function fetchRoutes() {
            getRoutes(formRef.current?.values || initialState);
        })();
        return () => {
            setRoutes([]);
        };
    }, []);

    const getRoutes = async (filter: IRouteFilter) => {
        setLoader(true)
        await routeService
            .getAllRoutes(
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
                            route_name: res?.route_name ?? '',
                            start_point_name: res?.start_point_name ?? '',
                            end_point_name: res?.end_point_name ?? '',
                            total_shops: res?.total_shops ?? 0,
                            total_distance: res?.total_distance ?? 0,
                            is_active: res?.is_active,
                            start_lat: res?.start_lat ?? '',
                            start_long: res?.start_long ?? '',
                            end_lat: res?.end_lat ?? '',
                            end_long: res?.end_long ?? '',
                            startLocation: {
                                lat: +res?.start_lat,
                                lng: +res?.start_long
                            },
                            endLocation: {
                                lat: +res?.end_lat,
                                lng: +res?.end_long
                            },
                        };
                    };
                    const customResponse = responseData.map(mapResponseToColumns);
                    setRoutes(customResponse);
                    setLoader(false)
                } else {
                    setRoutes([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: IRouteFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getRoutes(filter || initialState);
    };

    const handleAddClick = () => {
        routeRef.current = null;
        handleDialogOpen();
    };

    const handleEditClick = (route: IRouteModel) => {
        routeRef.current = route;
        handleDialogOpen();
    };

    const handleViewClick = (route: IRouteModel) => {
        routeRef.current = route;
        handleMapDialogOpen();
    };

    const onRouteAdd = () => {
        handleDialogClose();
        getRoutes(formRef.current?.values || initialState);
    };

    const handleActiveDeactiveRouteClick = async (route: IRouteModel) => {
        setRouteId(route?.id);
        setIs_active(route?.is_active);
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveRouteConfirm = () => {
        const requestbody = { is_active: !is_active }
        handleActiveDeactiveRoute(routeId, requestbody);
        setRouteId(null);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveRoute = async (id: number, requestbody: any) => {
        await routeService
            .activeDeactiveRoute(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    getRoutes(formRef.current?.values || initialState);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    const handleDeleteClick = (id: number) => {
        setRouteId(id);
        handleConfirmDialogOpenForDelete();
    };

    const handleDeleteConfirm = () => {
        handleRouteDelete(routeId);
        setRouteId(null);
        handleConfirmDialogCloseForDelete();
    };

    const handleRouteDelete = async (id: number) => {
        await routeService
            .deleteRoute(id)
            .then(async (response) => {
                if (response?.data?.status) {
                    getRoutes(formRef.current?.values || initialState);
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getRoutes, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Route</p>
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
                        getRoutes(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getRoutes(initialState);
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
                                            {column?.orderable && routes?.length > 1 ? (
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
                            {loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> :
                            routes?.length > 0 ? (
                                routes?.map((route: IRouteModel, index: number) => (
                                    <TableRow key={index} className="table-row" >
                                        <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                        <TableCell className='capitalize'>{route?.route_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{route?.id ? route?.start_point_name + '-' + route?.end_point_name : ''}</TableCell>
                                        <TableCell className='capitalize'>{route?.total_distance ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{route?.total_shops ?? ''}</TableCell>
                                        <TableCell className="text-center w-[230px]">
                                            <Switch
                                                className='mr-2'
                                                checked={route?.is_active || false}
                                                onClick={() => handleActiveDeactiveRouteClick(route)}
                                            />
                                            <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleEditClick(route)}
                                            >
                                                <AiOutlineEdit color="#209563" />
                                            </IconButton>
                                            {/* <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleDeleteClick(route?.id)}
                                            >
                                                <AiOutlineDelete color="#c34a41" />
                                            </IconButton> */}
                                            <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleViewClick(route)}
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
                title={`${routeRef.current?.id ? 'Update' : 'Add'} Route`}
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={
                    <RouteForm
                        route={routeRef.current}
                        onRouteAdd={onRouteAdd}
                        handleDialogClose={handleDialogClose}
                    />
                }
            />

            <DialogForm
                scroll='body'
                maxWidth="lg"
                title="Map"
                openDialog={mapOpenDialog}
                handleDialogClose={handleMapDialogClose}
                bodyContent={
                    <Map
                        startLocation={routeRef.current?.startLocation}
                        endLocation={routeRef.current?.endLocation}
                    />
                }
            />

            <ConfirmDialog
                title="Active/DeActive Route"
                maxWidth="sm"
                openDialog={openConfirmDialog}
                handleDialogClose={handleConfirmDialogClose}
                message={messages.RouteActiveDeActiveMsg}
                handleSuccess={handleActiveDeactiveRouteConfirm}
            />

            <ConfirmDialog
                title="Delete Route"
                maxWidth="sm"
                openDialog={openConfirmDialogDelete}
                handleDialogClose={handleConfirmDialogCloseForDelete}
                message={messages.RouteDeleteMsg}
                handleSuccess={handleDeleteConfirm}
            />
        </section>
    )
}

export default Route
