import { Box, Button, Grid, IconButton, Switch, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from '@mui/material';
import { Field, Formik } from 'formik';
import React from 'react'
import { FormikInput, FormikSelect } from '../../shared/formik-fields';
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
import { AiOutlineDelete, AiOutlineEdit } from 'react-icons/ai'
import { ICategoryModel, ICompanyModel, IProductModel } from '../../models/category';
import productService from '../../services/product-service';
import ProductForm from './ProductForm';
import companyService from '../../services/company-service';
import categoryService from '../../services/category-service';
import sub_categoryService from '../../services/sub_category-service';

interface IProductFilter {
    search: string;
    company: number;
    category: number;
    subCategory: number;
}

const Product: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const productRef = React.useRef<IProductModel>(null);

    const [products, setProducts] = React.useState([]);
    const [productId, setProductId] = React.useState(null);
    const [is_active, setIs_active] = React.useState(null);
    const [openDialog, setOpenDialog] = React.useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);
    const [openConfirmDialogDelete, setOpenConfirmDialogDelete] = React.useState(false);
    const [loader, setLoader] = React.useState(false);
    const [companies, setCompanies] = React.useState([]);
    const [category, setCategories] = React.useState<any>([]);
    const [subCategories, setSubCategories] = React.useState<any>([]);
    const [selectedIds, setSelectedIds] = React.useState({ companyId: null, categoryId: null, subCategoryId: null });
    const [seletctedFilter, setFilter] = React.useState<any>("");

    const handleDialogOpen = () => setOpenDialog(true);
    const handleDialogClose = () => setOpenDialog(false);
    const handleConfirmDialogOpen = () => setOpenConfirmDialog(true);
    const handleConfirmDialogClose = () => setOpenConfirmDialog(false);
    const handleConfirmDialogOpenForDelete = () => setOpenConfirmDialogDelete(true);
    const handleConfirmDialogCloseForDelete = () => setOpenConfirmDialogDelete(false);


    const initialState: IProductFilter = {
        search: '',
        company: 0,
        category: 0,
        subCategory: 0,
    };

    const columns: Array<IColumn> = React.useMemo(
        () => [
            {
                name: 'No.',
                data: 'index',
            },
            {
                name: 'Product',
                data: 'productName',
            },
            {
                name: 'Company',
                data: 'CompanyName',
            },
            {
                name: 'Price',
                data: 'price',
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
        (async function fetchProducts() {
            getProducts(formRef.current?.values || initialState);
        })();
        return () => {
            setProducts([]);
        };
    }, [selectedIds]);

    React.useEffect(() => {
        (async function fetchCompanies() {
            getCompanies();
        })();
        return () => {
            setCompanies([])
        }
    }, []);

    const getCompanies = async () => {
        await companyService
            .getAllCompaniesForDD()
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setCompanies(responseData);
                } else {
                    setCompanies([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const getProducts = async (filter: IProductFilter) => {
        setLoader(true);
        await productService
            .getAllProducts(
                filter?.search ? filter?.search : '',
                pageRef.current ? pageRef.current : null,
                selectedIds?.categoryId ? selectedIds?.categoryId : null,
                selectedIds?.subCategoryId ? selectedIds?.subCategoryId : null,
                selectedIds?.companyId ? selectedIds?.companyId : null,
                seletctedFilter ? seletctedFilter : null
            )
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    setLoader(false)
                    totalCountRef.current = response?.data?.data?.total;
                    const responseData = response?.data?.data?.results;
                    const mapResponseToColumns = (res) => {
                        return {
                            id: res?.id,
                            product_name: res?.product_name ?? '',
                            description: res?.description ?? '',
                            price: res?.price ?? '',
                            is_active: res?.is_active,
                            company: res?.company ? res?.company?.id : 0,
                            company_name: res?.company ? res?.company?.company_name : '',
                        };
                    };
                    const customResponse = responseData.map(mapResponseToColumns);
                    setProducts(customResponse);
                } else {
                    setProducts([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    React.useEffect(() => {
        (async function fetchCategories() {
            getCategories();
        })();
        return () => {
            setCategories([]);
        };
    }, []);

    const getCategories = async () => {
        await categoryService
            .getAllCategories(null, null, false)
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setCategories(responseData);
                } else {
                    setCategories([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    React.useEffect(() => {
        (async function fetchCategories() {
            getSubCategories();
        })();
        return () => {
            setSubCategories([]);
        };
    }, []);

    const getSubCategories = async () => {
        await sub_categoryService
            .getAllSubCategories(null, null, false, "category")
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setSubCategories(responseData);
                } else {
                    setSubCategories([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: IProductFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getProducts(filter || initialState);
    };

    const handleAddClick = () => {
        productRef.current = null;
        handleDialogOpen();
    };

    const handleEditClick = (product: IProductModel) => {
        productRef.current = product;
        handleDialogOpen();
    };

    const onProductAdd = () => {
        handleDialogClose();
        getProducts(formRef.current?.values || initialState);
    };

    const handleActiveDeactiveProductClick = async (product: IProductModel) => {
        setProductId(product?.id);
        setIs_active(product?.is_active);
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveProductConfirm = () => {
        const requestbody = { is_active: !is_active }
        handleActiveDeactiveProduct(productId, requestbody);
        setProductId(null);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveProduct = async (id: number, requestbody: any) => {
        await productService
            .activeDeactiveProduct(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    getProducts(formRef.current?.values || initialState);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    const handleDeleteClick = (id: number) => {
        setProductId(id);
        handleConfirmDialogOpenForDelete();
    };

    const handleDeleteConfirm = () => {
        handleProductDelete(productId);
        setProductId(null);
        handleConfirmDialogCloseForDelete();
    };

    const handleProductDelete = async (id: number) => {
        await productService
            .deleteProduct(id)
            .then(async (response) => {
                if (response?.data?.status) {
                    getProducts(formRef.current?.values || initialState);
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getProducts, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Product</p>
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
                        getProducts(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getProducts(initialState);
                    }}
                >
                    {(props) => {
                        const { values, setFieldValue, handleSubmit, resetForm } = props;
                        return (
                            <form onSubmit={handleSubmit} noValidate>
                                <Grid container spacing={2} className="mb-4" >
                                    <Grid item lg={3} md={5} sm={5} xs={2}>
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

                                    <Grid item xs={2}>
                                        <Field
                                            placeholder="Select Category"
                                            name="category"
                                            value={values?.category}
                                            defaultOption
                                            options={category?.map((category: ICategoryModel) => ({
                                                title: category?.category_name,
                                                value: category?.id,
                                            }))}
                                            onChange={(event) => {
                                                setFieldValue('category', event.target?.value)
                                                setSelectedIds({ ...selectedIds, categoryId: event.target?.value })
                                                if (seletctedFilter) {
                                                    setFilter("")
                                                }
                                                setFilter("sub_category__category")
                                            }}
                                            component={FormikSelect}
                                        />
                                    </Grid>

                                    <Grid item xs={2}>
                                        <Field
                                            placeholder="Select Sub Category"
                                            name="subCategory"
                                            value={values?.subCategory}
                                            defaultOption
                                            options={subCategories?.map((subCategory: any) => ({
                                                title: subCategory?.sub_category_name,
                                                value: subCategory?.id,
                                            }))}
                                            onChange={(event) => {
                                                setFieldValue('subCategory', event.target?.value)
                                                setSelectedIds({ ...selectedIds, subCategoryId: event.target?.value })
                                                if (seletctedFilter) {
                                                    setFilter("")
                                                }
                                                setFilter("sub_category")
                                            }}
                                            component={FormikSelect}
                                        />
                                    </Grid>

                                    <Grid item xs={2}>
                                        <Field
                                            placeholder="Select Company"
                                            name="company"
                                            value={values?.company}
                                            defaultOption
                                            options={companies?.map((company: ICompanyModel) => ({
                                                title: company?.company_name,
                                                value: company?.id,
                                            }))}
                                            onChange={(event) => {
                                                setFieldValue('company', event.target?.value)
                                                setSelectedIds({ ...selectedIds, companyId: event.target?.value })
                                                if (seletctedFilter) {
                                                    setFilter("")
                                                }
                                                setFilter("company")
                                            }}
                                            component={FormikSelect}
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
                                            {column?.orderable && products?.length > 1 ? (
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
                                products?.length > 0 ? (
                                    products?.map((product: IProductModel, index: number) => (
                                        <TableRow key={index} className="table-row" >
                                            <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                            <TableCell className='capitalize'>{product?.product_name ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{product?.company_name ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{product?.price ?? ''}</TableCell>
                                            <TableCell className='capitalize'>{product?.description ?? ''}</TableCell>
                                            <TableCell className="text-center w-[230px]">
                                                <Switch
                                                    className='mr-2'
                                                    checked={product?.is_active || false}
                                                    onClick={() => handleActiveDeactiveProductClick(product)}
                                                />
                                                <IconButton
                                                    size="medium"
                                                    edge="start"
                                                    disableFocusRipple
                                                    onClick={() => handleEditClick(product)}
                                                >
                                                    <AiOutlineEdit color="#209563" />
                                                </IconButton>
                                                <IconButton
                                                    size="medium"
                                                    edge="start"
                                                    disableFocusRipple
                                                    onClick={() => handleDeleteClick(product?.id)}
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

            <DialogForm
                scroll='body'
                maxWidth="sm"
                title={`${productRef.current?.id ? 'Update' : 'Add'} Product`}
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={
                    <ProductForm
                        product={productRef.current}
                        onProductAdd={onProductAdd}
                        handleDialogClose={handleDialogClose}
                    />
                }
            />

            <ConfirmDialog
                title="Active/DeActive Product"
                maxWidth="sm"
                openDialog={openConfirmDialog}
                handleDialogClose={handleConfirmDialogClose}
                message={messages.ProductActiveDeActiveMsg}
                handleSuccess={handleActiveDeactiveProductConfirm}
            />

            <ConfirmDialog
                title="Delete Product"
                maxWidth="sm"
                openDialog={openConfirmDialogDelete}
                handleDialogClose={handleConfirmDialogCloseForDelete}
                message={messages.ProductDeleteMsg}
                handleSuccess={handleDeleteConfirm}
            />
        </section>
    )
}

export default Product
