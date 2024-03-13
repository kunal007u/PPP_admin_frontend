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
import { ISubCategoryModel } from '../../models/category';
import SubCategoryForm from './SubCategoryForm';
import sub_categoryService from '../../services/sub_category-service';

interface ISubCategoryFilter {
    search: string;
}

const SubCategory: React.FC = () => {
    const totalCountRef = React.useRef(Digits.One);
    const pageRef = React.useRef<Pagination>(PAGINATION);
    const formRef = React.useRef(null);
    const subCategoryRef = React.useRef<ISubCategoryModel>(null);

    const [subcategories, setSubCategories] = React.useState([]);
    const [subCategoryId, setSubCategoryId] = React.useState(null);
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

    const initialState: ISubCategoryFilter = {
        search: '',
    };

    const columns: Array<IColumn> = React.useMemo(
        () => [
            {
                name: 'No.',
                data: 'index',
            },
            {
                name: 'Sub Category',
                data: 'subCategoryName',
            },
            {
                name: 'Category',
                data: 'categoryName',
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
        (async function fetchSubCategories() {
            getSubCategories(formRef.current?.values || initialState);
        })();
        return () => {
            setSubCategories([]);
        };
    }, []);

    const getSubCategories = async (filter: ISubCategoryFilter) => {
        setLoader(true)
        await sub_categoryService
            .getAllSubCategories(
                filter?.search ? filter?.search : '',
                pageRef.current ? pageRef.current : null,
                true
            )
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    totalCountRef.current = response?.data?.data?.total;
                    const responseData = response?.data?.data?.results;
                    const mapResponseToColumns = (res) => {
                        return {
                            id: res?.id,
                            sub_category_name: res?.sub_category_name ?? '',
                            is_active: res?.is_active,
                            category: res?.category ? res?.category?.id : 0,
                            category_name: res?.category ? res?.category?.category_name : '',
                        };
                    };
                    const customResponse = responseData.map(mapResponseToColumns);
                    setSubCategories(customResponse);
                    setLoader(false)
                } else {
                    setSubCategories([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSetPageDetails = async (filter: ISubCategoryFilter, pageDetail: Pagination) => {
        pageRef.current = pageDetail;
        await getSubCategories(filter || initialState);
    };

    const handleAddClick = () => {
        subCategoryRef.current = null;
        handleDialogOpen();
    };

    const handleEditClick = (subCategory: ISubCategoryModel) => {
        subCategoryRef.current = subCategory;
        handleDialogOpen();
    };

    const onSubCategoryAdd = () => {
        handleDialogClose();
        getSubCategories(formRef.current?.values || initialState);
    };

    const handleActiveDeactiveSubCategoryClick = async (subCategory: ISubCategoryModel) => {
        setSubCategoryId(subCategory?.id);
        setIs_active(subCategory?.is_active);
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveSubCategoryConfirm = () => {
        const requestbody = { is_active: !is_active }
        handleActiveDeactiveSubCategory(subCategoryId, requestbody);
        setSubCategoryId(null);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveSubCategory = async (id: number, requestbody: any) => {
        await sub_categoryService
            .activeDeactiveSubCategory(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    getSubCategories(formRef.current?.values || initialState);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    const handleDeleteClick = (id: number) => {
        setSubCategoryId(id);
        handleConfirmDialogOpenForDelete();
    };

    const handleDeleteConfirm = () => {
        handleSubCategoryDelete(subCategoryId);
        setSubCategoryId(null);
        handleConfirmDialogCloseForDelete();
    };

    const handleSubCategoryDelete = async (id: number) => {
        await sub_categoryService
            .deleteSubCategory(id)
            .then(async (response) => {
                if (response?.data?.status) {
                    getSubCategories(formRef.current?.values || initialState);
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const debouncedResults = React.useMemo(() => {
        return debounce(getSubCategories, 300);
    }, []);

    React.useEffect(() => {
        return () => {
            debouncedResults.cancel();
        };
    });

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>SubCategory</p>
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
                        getSubCategories(data);
                    }}
                    enableReinitialize
                    onReset={() => {
                        formRef.current = { values: null };
                        pageRef.current = { ...pageRef.current, page: Digits.One };
                        getSubCategories(initialState);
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
                                            {column?.orderable && subcategories?.length > 1 ? (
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
                                    subcategories?.length > 0 ? (
                                        subcategories?.map((subCategory: ISubCategoryModel, index: number) => (
                                            <TableRow key={index} className="table-row" >
                                                <TableCell>{!pageRef.current ? index + 1 : index + 1 + ((pageRef.current.page - 1) * pageRef.current.limit)}</TableCell>
                                                <TableCell className='capitalize'>{subCategory?.sub_category_name ?? ''}</TableCell>
                                                <TableCell className='capitalize'>{subCategory?.category_name ?? ''}</TableCell>
                                                <TableCell className="text-center w-[230px]">
                                                    <Switch
                                                        className='mr-2'
                                                        checked={subCategory?.is_active || false}
                                                        onClick={() => handleActiveDeactiveSubCategoryClick(subCategory)}
                                                    />
                                                    <IconButton
                                                        size="medium"
                                                        edge="start"
                                                        disableFocusRipple
                                                        onClick={() => handleEditClick(subCategory)}
                                                    >
                                                        <AiOutlineEdit color="#209563" />
                                                    </IconButton>
                                                    {/* <IconButton
                                                size="medium"
                                                edge="start"
                                                disableFocusRipple
                                                onClick={() => handleDeleteClick(subCategory?.id)}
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
                title={`${subCategoryRef.current?.id ? 'Update' : 'Add'} Sub Category`}
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                bodyContent={
                    <SubCategoryForm
                        subCategory={subCategoryRef.current}
                        onSubCategoryAdd={onSubCategoryAdd}
                        handleDialogClose={handleDialogClose}
                    />
                }
            />

            <ConfirmDialog
                title="Active/DeActive Sub Category"
                maxWidth="sm"
                openDialog={openConfirmDialog}
                handleDialogClose={handleConfirmDialogClose}
                message={messages.SubCategoryActiveDeActiveMsg}
                handleSuccess={handleActiveDeactiveSubCategoryConfirm}
            />

            <ConfirmDialog
                title="Delete Sub Category"
                maxWidth="sm"
                openDialog={openConfirmDialogDelete}
                handleDialogClose={handleConfirmDialogCloseForDelete}
                message={messages.SubCategoryDeleteMsg}
                handleSuccess={handleDeleteConfirm}
            />
        </section>
    )
}

export default SubCategory
