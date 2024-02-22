import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput, FormikSelect } from '../../shared/formik-fields';
import { ICategoryModel, ISubCategoryModel } from '../../models/category';
import categoryService from '../../services/category-service';
import sub_categoryService from '../../services/sub_category-service';
import { SubCategoryValidationSchema } from '../../validation/category';
import { generatePayload } from '../../utils/commonFunctions';

interface SubCategoryFormProps {
    subCategory: ISubCategoryModel;
    onSubCategoryAdd?: () => void;
    handleDialogClose: () => void;
}

const SubCategoryForm: React.FC<SubCategoryFormProps> = ({ subCategory, onSubCategoryAdd, handleDialogClose }) => {
    const [categories, setCategories] = React.useState([]);

    const initialState: ISubCategoryModel = {
        id: null,
        sub_category_name: '',
        category: 0,
    };

    const getData = () => subCategory || initialState;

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
            .getAllCategoriesForDD()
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

    const handleSubmit = async (value: ISubCategoryModel) => {
        const updatePayload = generatePayload(subCategory, value);
        if (subCategory?.id) {
            await sub_categoryService
                .updateSubCategory(subCategory?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onSubCategoryAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await sub_categoryService
                .createSubCategory(updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onSubCategoryAdd();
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
            validationSchema={SubCategoryValidationSchema}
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
                                    <label>Name</label>
                                    <Field
                                        placeholder="Name"
                                        name="sub_category_name"
                                        value={values?.sub_category_name}
                                        onChange={(event) => setFieldValue("sub_category_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Select Category</label>
                                    <Field
                                        placeholder="Select Category"
                                        name="category"
                                        value={values?.category}
                                        defaultOption
                                        options={categories?.map((category: ICategoryModel) => ({
                                            title: category?.category_name,
                                            value: category?.id,
                                        }))}
                                        onChange={(event) => setFieldValue('category', event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {subCategory?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default SubCategoryForm
