import * as Yup from 'yup';

export const ShopValidationSchema = () => {
    return Yup.object().shape({
        shop_name: Yup.string().required('Shop Name is required!'),
        contact_person_name: Yup.string().required('Contact Person Name is required!'),
        phone: Yup.string().required('Phone Number is required!'),
        address: Yup.string().required('Address is required!'),
        lat: Yup.string().required('Latitude is required!'),
        long: Yup.string().required('Longitude required!'),
        route: Yup.number().nullable().required('Route is required!').moreThan(0, 'Route is required!'),
        salesman: Yup.number().nullable().required('Salesman is required!').moreThan(0, 'Salesman is required!'),
        target: Yup.array()
            .of(
                Yup.object().shape({
                    target: Yup.string().required('Target is required!'),
                    category: Yup.number().nullable().required('Category is required!').moreThan(0, 'Category is required!'),
                })
            )
            .required('Must have Targets')
            .min(1, 'Minimum of 3 Targets'),
    });
};

















