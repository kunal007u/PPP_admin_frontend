import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { ErrorMessage, Field, FieldArray, Formik } from 'formik';
import React from 'react';
import { toast } from 'react-toastify';
import { ICategoryModel, ICompanyModel, IProductModel, ISubCategoryModel } from '../../models/category';
import categoryService from '../../services/category-service';
import companyService from '../../services/company-service';
import productService from '../../services/product-service';
import sub_categoryService from '../../services/sub_category-service';
import { FormikInput, FormikSelect } from '../../shared/formik-fields';
import { generatePayload } from '../../utils/commonFunctions';
import { ProductValidationSchema } from '../../validation/category';
import { MdDeleteForever } from 'react-icons/md';
import { FaPlusCircle } from 'react-icons/fa';

interface ProductFormProps {
    product: IProductModel;
    onProductAdd?: () => void;
    handleDialogClose: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onProductAdd, handleDialogClose }) => {
    const [companies, setCompanies] = React.useState([]);
    const [category, setCategories] = React.useState<any>([])
    const [subCategory, setSubCategories] = React.useState<any>([])
    const [categoryId, setCategoryId] = React.useState<any>(0)

    const initialState: IProductModel = {
        id: null,
        product_name: '',
        description: '',
        price: [{
            price : '',
        }],
        company: 0,
        category: 0,
        sub_category: 0,
    };

    const getData = () => product || initialState;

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
    }, [categoryId]);

    const getSubCategories = async () => {
        await sub_categoryService
            .getAllSubCategories(null, null, false, "category", categoryId)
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


    const handleSubmit = async (value: IProductModel) => {
        const updatePayload = generatePayload(product, value);
        if (product?.id) {
            await productService
                .updateProduct(product?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onProductAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await productService
                .createProduct(value)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onProductAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        }
    };

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            // validationSchema={ProductValidationSchema}
            enableReinitialize={true}
            validateOnBlur={false}
            validateOnChange={true}
        >
            {(props) => {
                const { values, setFieldValue, handleSubmit } = props;
                return (
                    <form onSubmit={handleSubmit} noValidate>
                        <DialogContent>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <label>Select category</label>
                                    <Field
                                        placeholder="Select category"
                                        name="category"
                                        value={values?.category}
                                        defaultOption
                                        options={category?.map((category: ICategoryModel) => ({
                                            title: category?.category_name,
                                            value: category?.id,
                                        }))}
                                        onChange={(event) => {
                                            setFieldValue('category', event.target?.value)
                                            setCategoryId(event.target?.value)
                                        }}
                                        component={FormikSelect}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Select sub-category</label>
                                    <Field
                                        placeholder="Select sub-category"
                                        name="subCategory"
                                        value={values?.sub_category}
                                        defaultOption
                                        options={subCategory?.map((subCategory: ISubCategoryModel) => ({
                                            title: subCategory?.sub_category_name,
                                            value: subCategory?.id,
                                        }))}
                                        disabled={values?.category <= 0}
                                        onChange={(event) => setFieldValue('sub_category', event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Select Company</label>
                                    <Field
                                        placeholder="Select Company"
                                        name="company"
                                        value={values?.company}
                                        defaultOption
                                        options={companies?.map((company: ICompanyModel) => ({
                                            title: company?.company_name,
                                            value: company?.id,
                                        }))}
                                        onChange={(event) => setFieldValue('company', event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <label>Name</label>
                                    <Field
                                        placeholder="Name"
                                        name="product_name"
                                        value={values?.product_name}
                                        onChange={(event) => setFieldValue("product_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Description</label>
                                    <Field
                                        placeholder="Description"
                                        name="description"
                                        value={values?.description}
                                        onChange={(event) => setFieldValue("description", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                {/* <Grid item xs={12}>
                                    <label>Price</label>
                                    <Field
                                        placeholder="Price"
                                        name="price"
                                        value={values?.price}
                                        onChange={(event) => setFieldValue("price", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid> */}
                                <Grid item xs={12}>
                                    <div className='text-xl font-bold mb-3'>Shop Targets</div>
                                    <FieldArray
                                        name="price"
                                        render={(arrayHelpers) => {
                                            console.log("arrayHelpers:", arrayHelpers)
                                          
                                            return (
                                            <>
                                                {values?.price?.map((target, index) => {
                                                    return <Grid container spacing={3} key={index} className='mb-3 items-end'>
                                                        <Grid item xs={5}>
                                                            <label>Price</label>
                                                            <Field
                                                                name={`price.${index}.price`}
                                                                placeholder="Price"
                                                                value={values?.price[index]?.price}
                                                                onChange={(event) => setFieldValue(`price.${index}.price`, event.target?.value)}
                                                                component={FormikInput}
                                                            />
                                                            <ErrorMessage name={`price.${index}.price`} component="p" className="error-message" />
                                                        </Grid>
                                                      
                                                        <Grid item xs={3} className='flex gap-3'>
                                                            {index > 0 && (
                                                                <button
                                                                    type="button"
                                                                    className='flex items-center gap-2 bg-[#ed008c] p-3 rounded-lg text-white'
                                                                    onClick={() => arrayHelpers.remove(index)}
                                                                >
                                                                    <MdDeleteForever className='text-xl' />
                                                                </button>
                                                            )}
                                                            {values?.price?.length === (index + 1) && (
                                                                <Button
                                                                    variant="contained"
                                                                    color="secondary"
                                                                    type="button"
                                                                    className='outlinedBtn'
                                                                    onClick={() => arrayHelpers.push({ price: '' })}
                                                                >
                                                                    <FaPlusCircle className='text-white mr-2' /> Add More
                                                                </Button>
                                                            )}
                                                        </Grid>
                                                    </Grid>
                                                })}
                                            </>
                                        )}}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {product?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default ProductForm
