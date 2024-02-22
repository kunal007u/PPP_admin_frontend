import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { IEmployeesModel } from '../../models/employee';
import { CustomDropzoneInput, FormikDatePicker, FormikInput, FormikSelect } from '../../shared/formik-fields';
import designationService from '../../services/designation-service';
import { PAGINATION } from '../../shared/constants/pagination';
import { IDesignationModel } from '../../models/designation';
import { DateToLocalDateString } from '../../utils/dateFormat';
import employeeService from '../../services/employee-service';
import { EmployeeValidationSchema } from '../../validation/employee';

interface EmployeeFormProps {
    employee: IEmployeesModel;
    onEmployeeAdd?: () => void;
    handleDialogClose: () => void;
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onEmployeeAdd, handleDialogClose }) => {
    const [preview, setPreview] = React.useState(null);

    React.useEffect(() => {
        if (employee?.id) setPreview(employee?.photo);
    }, [employee]);

    const initialState: IEmployeesModel = {
        id: null,
        name: '',
        address: '',
        phone: '',
        aadhar_card_number: '',
        pan_card_number: '',
        joining_date: '',
        salary: '',
        photo: '',
        designation: {
            id: null,
        },
        designation_id: 0,
    };

    const employeeObj = { designation_id: employee?.designation?.id || 0, ...employee }

    const getData = () => employee ? employeeObj : initialState;

    const [designations, setDesignations] = React.useState([]);

    React.useEffect(() => {
        (async function fetchDesignations() {
            getDesignations();
        })();
        return () => {
            setDesignations([]);
        };
    }, []);

    const getDesignations = async () => {
        await designationService
            .getAllDesignations('', PAGINATION)
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data?.results;
                    setDesignations(responseData);
                } else {
                    setDesignations([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSubmit = async (value: IEmployeesModel) => {
        const submitObj = { designation: value?.designation_id, ...value, phone: `+91${value?.phone}` }

        const formData = new FormData();
        // for (const element of Object.keys(submitObj)) formData.append(element, submitObj[element]);

        Object.entries(submitObj).forEach(([key, values]: any) => {

            if (key === 'photo' && !(values instanceof File)) {
                console.log("hello");
                return;
            }
            {
                if (Array.isArray(values)) {
                    values.forEach((v) => {
                        formData.append(`${key}`, v);
                    });
                } else {
                    formData.append(key, values);
                }
            }
        })

        if (employee?.id) {
            await employeeService
                .updateEmployee(employee?.id, formData)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onEmployeeAdd();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await employeeService
                .createEmployee(formData)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onEmployeeAdd();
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
            validationSchema={EmployeeValidationSchema}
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
                                <Grid item xs={6}>
                                    <label>Name</label>
                                    <Field
                                        placeholder="Name"
                                        name="name"
                                        value={values?.name}
                                        onChange={(event) => setFieldValue("name", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Phone</label>
                                    <Field
                                        placeholder="Phone"
                                        name="phone"
                                        value={values?.phone}
                                        onChange={(event) => setFieldValue("phone", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Aadhar Card Number</label>
                                    <Field
                                        placeholder="Aadhar Card Number"
                                        name="aadhar_card_number"
                                        type='number'
                                        value={values?.aadhar_card_number}
                                        onChange={(event) => setFieldValue("aadhar_card_number", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Pan Card Number</label>
                                    <Field
                                        placeholder="Pan Card Number"
                                        name="pan_card_number"
                                        value={values?.pan_card_number}
                                        onChange={(event) => setFieldValue("pan_card_number", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Address</label>
                                    <Field
                                        placeholder="Address"
                                        name="address"
                                        multiline
                                        maxRows={3}
                                        minRows={3}
                                        value={values?.address}
                                        onChange={(event) => setFieldValue("address", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Select Designation</label>
                                    <Field
                                        placeholder="Select Designation"
                                        name="designation_id"
                                        value={values?.designation_id}
                                        defaultOption
                                        options={designations?.map((designation: IDesignationModel) => ({
                                            title: designation?.designation_name,
                                            value: designation?.id,
                                        }))}
                                        onChange={(event) => setFieldValue('designation_id', event?.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>
                                {/* <Grid item xs={6}>
                                    <label>Joining Date</label>
                                    <Field
                                        name="joining_date"
                                        value={values?.joining_date}
                                        onChange={(value) => setFieldValue("joining_date", DateToLocalDateString(value))}
                                        component={FormikDatePicker}
                                    />
                                </Grid> */}
                                <Grid item xs={6}>
                                    <div className='mb-5'>
                                        <label>Joining Date</label>
                                        <Field
                                            name="joining_date"
                                            value={values?.joining_date}
                                            onChange={(value) => setFieldValue("joining_date", DateToLocalDateString(value))}
                                            component={FormikDatePicker}
                                        />
                                    </div>

                                    <label>Salary</label>
                                    <Field
                                        placeholder="Salary"
                                        name="salary"
                                        type='number'
                                        value={values?.salary}
                                        onChange={(event) => setFieldValue("salary", event?.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Image</label>
                                    <Field
                                        placeholder="Image"
                                        name="photo"
                                        onChange={(files) => {
                                            const file = files?.type === "application/pdf" ? files : URL.createObjectURL(files)
                                            setPreview(file);
                                            setFieldValue('photo', files)
                                        }}
                                        preview={preview}
                                        onRemoveImg={(e) => {
                                            e.stopPropagation();
                                            setPreview(null);
                                            setFieldValue('photo', null)
                                        }}
                                        component={CustomDropzoneInput}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {employee?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default EmployeeForm
