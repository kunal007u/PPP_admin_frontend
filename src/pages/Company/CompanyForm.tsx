import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput, FormikSelect } from '../../shared/formik-fields';
import { ICompanyModel, ISubCategoryModel } from '../../models/category';
import sub_categoryService from '../../services/sub_category-service';
import companyService from '../../services/company-service';
import { CompanyValidationSchema } from '../../validation/category';
import { generatePayload } from '../../utils/commonFunctions';

interface CompanyFormProps {
    company: ICompanyModel;
    onCompanyAdd?: () => void;
    handleDialogClose: () => void;
}

const CompanyForm: React.FC<CompanyFormProps> = ({ company, onCompanyAdd, handleDialogClose }) => {
    // const [subCategories, setSubCategories] = React.useState([]);

    const initialState: ICompanyModel = {
        id: null,
        company_name: '',
        // sub_category: 0,
    };

    const getData = () => company || initialState;

    // React.useEffect(() => {
    //     (async function fetchSubCategories() {
    //         getSubCategories();
    //     })();
    //     return () => {
    //         setSubCategories([])
    //     }
    // }, []);

    // const getSubCategories = async () => {
    //     await sub_categoryService
    //         .getAllSubCategoriesForDD()
    //         .then((response) => {
    //             const { status } = response?.data;
    //             if (status) {
    //                 const responseData = response?.data?.data;
    //                 setSubCategories(responseData);
    //             } else {
    //                 setSubCategories([]);
    //             }
    //         })
    //         .catch((error: Error) => toast.error(error?.message));
    // };

    const handleSubmit = async (value: ICompanyModel) => {
        const updatePayload = generatePayload(company, value);
        if (company?.id) {
            await companyService
                .updateCompany(company?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onCompanyAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await companyService
                .createCompany(value)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onCompanyAdd();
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
            validationSchema={CompanyValidationSchema}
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
                                        name="company_name"
                                        value={values?.company_name}
                                        onChange={(event) => setFieldValue("company_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                {/* <Grid item xs={12}>
                                    <label>Select Sub Category</label>
                                    <Field
                                        placeholder="Select Sub Category"
                                        name="sub_category"
                                        value={values?.sub_category}
                                        defaultOption
                                        options={subCategories?.map((subCategory: ISubCategoryModel) => ({
                                            title: subCategory?.sub_category_name,
                                            value: subCategory?.id,
                                        }))}
                                        onChange={(event) => setFieldValue('sub_category', event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid> */}
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {company?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default CompanyForm
