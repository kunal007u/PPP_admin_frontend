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
import { AiOutlineDelete, AiOutlineEdit } from 'react-icons/ai'
import { ICategoryModel } from '../../models/category';
import categoryService from '../../services/category-service';
import CategoryForm from './CategoryForm';

interface ICategoryFilter {
    search: string;
}

const Category: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const categoryRef = React.useRef<ICategoryModel>(null);

    const [categories, setCategories] = React.useState([]);
    const [categoryId, setCategoryId] = React.useState(null);
    const [is_active, setIs_active] = React.useState(null);
    const [openDialog, setOpenDialog] = React.useState(false);
    const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);
    const [openConfirmDialogDelete, setOpenConfirmDialogDelete] = React.useState(false);
    const [loader, setLoader] = React.useState(false);


    const handleDialogOpen = () => setOpenDialog(true);
    const handleDialogClose = () => setOpenDialog(false);
    const handleConfirmDialogOpen = () => setOpenConfirmDialog(true);
    const handleConfirmDialogClose = () => setOpenConfirmDialog(false);
    const handleConfirmDialogOpenForDelete = () => setOpenConfirmDialogDelete(true);
    const handleConfirmDialogCloseForDelete = () => setOpenConfirmDialogDelete(false);

    const initialState: ICategoryFilter = {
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
                name: 'Action',
                data: 'action',
                className: 'text-center',
            },
        ],
        [],
    );

    React.useEffect(() => {
        (async function fetchCategories() {
            getCategories(formRef.current?.values || initialState);
        })();
        return () => {
            setCategories([]);
        };
    }, []);

    const getCategories = async (filter: ICategoryFilter) => {
        setLoader(true)
        await categoryService
            .getAllCategories(
                filter?.search ? filter?.search : '',
                pageRef.current ? pageRef.current : null
            )
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    totalCountRef.current = response?.data?.data?.total;
                    const responseData = response?.data?.data?.results;
                    setCategories(responseData);
                    setLoader(false)
                } else {
                    setCategories([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: ICategoryFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getCategories(filter || initialState);
    };

    const handleAddClick = () => {
        categoryRef.current = null;
        handleDialogOpen();
    };

    const handleEditClick = (category: ICategoryModel) => {
        categoryRef.current = category;
        handleDialogOpen();
    };

    const onCategoryAdd = () => {
        handleDialogClose();
        getCategories(formRef.current?.values || initialState);
    };

    const handleActiveDeactiveCategoryClick = async (category: ICategoryModel) => {
        setCategoryId(category?.id);
        setIs_active(category?.is_active);
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveCategoryConfirm = () => {
        const requestbody = { is_active: !is_active }
        handleActiveDeactiveCategory(categoryId, requestbody);
        setCategoryId(null);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveCategory = async (id: number, requestbody: any) => {
        await categoryService
            .activeDeactiveCategory(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    getCategories(formRef.current?.values || initialState);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    const handleDeleteClick = (id: number) => {
        setCategoryId(id);
        handleConfirmDialogOpenForDelete();
    };

    const handleDeleteConfirm = () => {
        handleCategoryDelete(categoryId);
        setCategoryId(null);
        handleConfirmDialogCloseForDelete();
    };

    const handleCategoryDelete = async (id: number) => {
        await categoryService
            .deleteCategory(id)
            .then(async (response) => {
                if (response?.data?.status) {
                    getCategories(formRef.current?.values || initialState);
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getCategories, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Category</p>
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
                        getCategories(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getCategories(initialState);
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
                                            {column?.orderable && categories?.length > 1 ? (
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
                                    categories?.length > 0 ? (
                                        categories?.map((category: ICategoryModel, index: number) => (
                                            <TableRow key={index} className="table-row" >
                                                <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                                <TableCell className='capitalize'>{category?.category_name ?? ''}</TableCell>
                                                <TableCell className="text-center w-[230px]">
                                                    <Switch
                                                        className='mr-2'
                                                        checked={category?.is_active || false}
                                                        onClick={() => handleActiveDeactiveCategoryClick(category)}
                                                    />
                                                    <IconButton
                                                        size="medium"
                                                        edge="start"
                                                        disableFocusRipple
                                                        onClick={() => handleEditClick(category)}
                                                    >
                                                        <AiOutlineEdit color="#209563" />
                                                    </IconButton>
                                                    {/* <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleDeleteClick(category?.id)}
                                            >
                                                <AiOutlineDelete color="#c34a41" />
                                            </IconButton> */}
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
                title={`${categoryRef.current?.id ? 'Update' : 'Add'} Category`}
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={
                    <CategoryForm
                        category={categoryRef.current}
                        onCategoryAdd={onCategoryAdd}
                        handleDialogClose={handleDialogClose}
                    />
                }
            />

            <ConfirmDialog
                title="Active/DeActive Category"
                maxWidth="sm"
                openDialog={openConfirmDialog}
                handleDialogClose={handleConfirmDialogClose}
                message={messages.CategoryActiveDeActiveMsg}
                handleSuccess={handleActiveDeactiveCategoryConfirm}
            />

            <ConfirmDialog
                title="Delete Category"
                maxWidth="sm"
                openDialog={openConfirmDialogDelete}
                handleDialogClose={handleConfirmDialogCloseForDelete}
                message={messages.CategoryDeleteMsg}
                handleSuccess={handleDeleteConfirm}
            />
        </section>
    )
}

export default Category
