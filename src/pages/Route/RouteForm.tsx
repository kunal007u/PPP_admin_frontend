import React from 'react';
import { toast } from 'react-toastify';
import { Field, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput } from '../../shared/formik-fields';
import { IRouteModel } from '../../models/route';
import routeService from '../../services/route-service';

interface RouteFormProps {
    route: IRouteModel;
    onRouteAdd?: () => void;
    handleDialogClose: () => void;
}

const RouteForm: React.FC<RouteFormProps> = ({ route, onRouteAdd, handleDialogClose }) => {
    const initialState: IRouteModel = {
        id: null,
        route_name: '',
        total_shops: null,
        total_distance: null,
        start_point_name: '',
        start_lat: '',
        start_long: '',
        end_point_name: '',
        end_lat: '',
        end_long: '',
    };

    const getData = () => route || initialState;

    const handleSubmit = async (value: IRouteModel) => {
        if (route?.id) {
            await routeService
                .updateRoute(route?.id, value)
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
                                    <label>Name</label>
                                    <Field
                                        placeholder="Name"
                                        name="route_name"
                                        value={values?.route_name}
                                        onChange={(event) => setFieldValue("route_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label>Name</label>
                                    <Field
                                        placeholder="Name"
                                        name="route_name"
                                        value={values?.route_name}
                                        onChange={(event) => setFieldValue("route_name", event.target?.value)}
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
