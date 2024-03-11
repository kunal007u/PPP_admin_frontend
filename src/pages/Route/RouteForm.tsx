import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput } from '../../shared/formik-fields';
import { IRouteModel } from '../../models/route';
import routeService from '../../services/route-service';
import { RouteValidationSchema } from '../../validation/route';
import { generatePayload } from '../../utils/commonFunctions';

interface RouteFormProps {
    route: IRouteModel;
    onRouteAdd?: () => void;
    handleDialogClose: () => void;
}

const RouteForm: React.FC<RouteFormProps> = ({ route, onRouteAdd, handleDialogClose }) => {
    console.log("🚀 ~ route:", route)
    const initialState: IRouteModel = {
        id: null,
        route_name: '',
        start_point_name: '',
        start_lat: '',
        start_long: '',
        end_point_name: '',
        end_lat: '',
        end_long: '',
    };

    const getData = () => route || initialState;

    const handleSubmit = async (value: IRouteModel) => {
        const updatePayload = generatePayload(route, value);
        if (route?.id) {
            await routeService
                .updateRoute(route?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onRouteAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await routeService
                .createRoute(value)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onRouteAdd();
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
            validationSchema={RouteValidationSchema}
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
                                    <label>Route Name</label>
                                    <Field
                                        placeholder="Route Name"
                                        name="route_name"
                                        value={values?.route_name}
                                        onChange={(event) => setFieldValue("route_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Start Point Name</label>
                                    <Field
                                        placeholder="Start Point Name"
                                        name="start_point_name"
                                        value={values?.start_point_name}
                                        onChange={(event) => setFieldValue("start_point_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Start Lat</label>
                                    <Field
                                        placeholder="Start Lat"
                                        name="start_lat"
                                        value={values?.start_lat}
                                        onChange={(event) => setFieldValue("start_lat", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Start Lng</label>
                                    <Field
                                        placeholder="Start Lng"
                                        name="start_long"
                                        value={values?.start_long}
                                        onChange={(event) => setFieldValue("start_long", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>End Point Name</label>
                                    <Field
                                        placeholder="End Point Name"
                                        name="end_point_name"
                                        value={values?.end_point_name}
                                        onChange={(event) => setFieldValue("end_point_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>End Lat</label>
                                    <Field
                                        placeholder="End Lat"
                                        name="end_lat"
                                        value={values?.end_lat}
                                        onChange={(event) => setFieldValue("end_lat", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>End Lng</label>
                                    <Field
                                        placeholder="End Lng"
                                        name="end_long"
                                        value={values?.end_long}
                                        onChange={(event) => setFieldValue("end_long", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {route?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    )
}

export default RouteForm
