import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput } from '../../shared/formik-fields';
import { ICategoryModel } from '../../models/category';
import categoryService from '../../services/category-service';
import { CategoryValidationSchema } from '../../validation/category';
import { generatePayload } from '../../utils/commonFunctions';

interface CategoryFormProps {
    category: ICategoryModel;
    onCategoryAdd?: () => void;
    handleDialogClose: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ category, onCategoryAdd, handleDialogClose }) => {
    const initialState: ICategoryModel = {
        id: null,
        category_name: '',
    };

    const getData = () => category || initialState;

    const handleSubmit = async (value: ICategoryModel) => {
        const updatePayload = generatePayload(category, value);
        if (category?.id) {
            await categoryService
                .updateCategory(category?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onCategoryAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await categoryService
                .createCategory(value)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onCategoryAdd();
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
            validationSchema={CategoryValidationSchema}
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
                                        name="category_name"
                                        value={values?.category_name}
                                        onChange={(event) => setFieldValue("category_name", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {category?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default CategoryForm
