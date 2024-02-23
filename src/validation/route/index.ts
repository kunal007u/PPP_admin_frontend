import * as Yup from 'yup';

export const RouteValidationSchema = () => {
    return Yup.object().shape({
        route_name: Yup.string().required('Route Name is required!'),
        start_point_name: Yup.string().required('Start Point Name is required!'),
        start_lat: Yup.string().required('Start Lat is required!'),
        start_long: Yup.string().required('Start Lng is required!'),
        end_point_name: Yup.string().required('End Point Name is required!'),
        end_lat: Yup.string().required('End Lat is required!'),
        end_long: Yup.string().required('End Lng required!'),
    });
};