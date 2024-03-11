import * as Yup from 'yup';

export const CategoryValidationSchema = () => {
    return Yup.object().shape({
        category_name: Yup.string().required('Name is required!'),
    });
};

export const SubCategoryValidationSchema = () => {
    return Yup.object().shape({
        sub_category_name: Yup.string().required('Name is required!'),
        category: Yup.number().nullable().required('Category is required!').moreThan(0, 'Category is required!'),
    });
};

export const CompanyValidationSchema = () => {
    return Yup.object().shape({
        company_name: Yup.string().required('Name is required!'),
        // sub_category: Yup.number().nullable().required('Sub Category is required!').moreThan(0, 'Sub Category is required!'),
    });
};

export const ProductValidationSchema = () => {
    return Yup.object().shape({
        product_name: Yup.string().required('Name is required!'),
        description: Yup.string().required('Description is required!'),
        price: Yup.string().required('Price is required!'),
        company: Yup.number().nullable().required('Sub Category is required!').moreThan(0, 'Sub Category is required!'),
    });
};