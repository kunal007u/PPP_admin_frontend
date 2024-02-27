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
import { IShopModel } from '../../models/route';
import shopService from '../../services/shop-service';
import ShopForm from './ShopForm';

interface IShopFilter {
    search: string;
}

const Shop: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const shopRef = React.useRef<IShopModel>(null);

    const [shops, setShops] = React.useState([]);
    const [shopId, setShopId] = React.useState(null);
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

    const initialState: IShopFilter = {
        search: '',
    };

    const columns: Array<IColumn> = React.useMemo(
        () => [
            {
                name: 'No.',
                data: 'index',
            },
            {
                name: 'Shop',
                data: 'shop_name',
            },
            {
                name: 'Contact Person',
                data: 'contact_person_name',
            },
            {
                name: 'Mobile No.',
                data: 'phone',
            },
            {
                name: 'Route',
                data: 'route_name',
            },
            {
                name: 'Salesman',
                data: 'salesman_name',
            },
            {
                name: 'Taregts',
                data: 'target_total',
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
        (async function fetchShops() {
            getShops(formRef.current?.values || initialState);
        })();
        return () => {
            setShops([]);
        };
    }, []);

    const getShops = async (filter: IShopFilter) => {
        setLoader(true);
        await shopService
            .getAllShops(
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
                            target_total: res?.target_total ?? 0,
                            shop_name: res?.shop_name ?? '',
                            address: res?.address ?? '',
                            phone: res?.phone ?? '',
                            contact_person_name: res?.contact_person_name ?? '',
                            lat: res?.lat ?? '',
                            long: res?.long ?? '',
                            is_active: res?.is_active,
                            route: res?.route ? res?.route?.id : null,
                            route_name: res?.route ? res?.route?.route_name : '',
                            salesman: res?.salesman ? res?.salesman?.id : null,
                            salesman_name: res?.salesman ? res?.salesman?.name : '',
                            target: res?.target ?? null,
                        };
                    };
                    const customResponse = responseData.map(mapResponseToColumns);
                    setShops(customResponse);
                } else {
                    setShops([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: IShopFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getShops(filter || initialState);
    };

    const handleAddClick = () => {
        shopRef.current = null;
        handleDialogOpen();
    };

    const handleEditClick = (shop: IShopModel) => {
        shopRef.current = shop;
        handleDialogOpen();
    };

    const handleViewClick = (shop: IShopModel) => {
        shopRef.current = shop;
        handleMapDialogOpen();
    };

    const onShopAdd = () => {
        handleDialogClose();
        getShops(formRef.current?.values || initialState);
    };

    const handleActiveDeactiveShopClick = async (shop: IShopModel) => {
        setShopId(shop?.id);
        setIs_active(shop?.is_active);
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveShopConfirm = () => {
        const requestbody = { is_active: !is_active }
        handleActiveDeactiveShop(shopId, requestbody);
        setShopId(null);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveShop = async (id: number, requestbody: any) => {
        await shopService
            .activeDeactiveShop(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    getShops(formRef.current?.values || initialState);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    const handleDeleteClick = (id: number) => {
        setShopId(id);
        handleConfirmDialogOpenForDelete();
    };

    const handleDeleteConfirm = () => {
        handleShopDelete(shopId);
        setShopId(null);
        handleConfirmDialogCloseForDelete();
    };

    const handleShopDelete = async (id: number) => {
        await shopService
            .deleteShop(id)
            .then(async (response) => {
                if (response?.data?.status) {
                    getShops(formRef.current?.values || initialState);
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getShops, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Shop</p>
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
                        getShops(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getShops(initialState);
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
                                            {column?.orderable && shops?.length > 1 ? (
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
                            {loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> : shops?.length > 0 ? (
                                shops?.map((shop: IShopModel, index: number) => (
                                    <TableRow key={index} className="table-row" >
                                        <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                        <TableCell className='capitalize'>{shop?.shop_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{shop?.contact_person_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{shop?.phone ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{shop?.route_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{shop?.salesman_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{shop?.target_total ?? 0}</TableCell>
                                        <TableCell className="text-center w-[230px]">
                                            <Switch
                                                className='mr-2'
                                                checked={shop?.is_active || false}
                                                onClick={() => handleActiveDeactiveShopClick(shop)}
                                            />
                                            <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleEditClick(shop)}
                                            >
                                                <AiOutlineEdit color="#209563" />
                                            </IconButton>
                                            {/* <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleDeleteClick(shop?.id)}
                                            >
                                                <AiOutlineDelete color="#c34a41" />
                                            </IconButton> */}
                                            <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleViewClick(shop)}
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
                maxWidth="lg"
                title={`${shopRef.current?.id ? 'Update' : 'Add'} Shop`}
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={
                    <ShopForm
                        shop={shopRef.current}
                        onShopAdd={onShopAdd}
                        handleDialogClose={handleDialogClose}
                    />
                }
            />

            {/* <DialogForm
                scroll='body'
                maxWidth="lg"
                title="Map"
                openDialog={mapOpenDialog}
                handleDialogClose={handleMapDialogClose}
                bodyContent={
                    <Map
                        startLocation={shopRef.current?.startLocation}
                        endLocation={shopRef.current?.endLocation}
                    />
                }
            /> */}

            <ConfirmDialog
                title="Active/DeActive Shop"
                maxWidth="sm"
                openDialog={openConfirmDialog}
                handleDialogClose={handleConfirmDialogClose}
                message={messages.ShopActiveDeActiveMsg}
                handleSuccess={handleActiveDeactiveShopConfirm}
            />

            <ConfirmDialog
                title="Delete Shop"
                maxWidth="sm"
                openDialog={openConfirmDialogDelete}
                handleDialogClose={handleConfirmDialogCloseForDelete}
                message={messages.ShopDeleteMsg}
                handleSuccess={handleDeleteConfirm}
            />
        </section>
    )
}

export default Shop
