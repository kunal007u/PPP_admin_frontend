import * as Yup from 'yup';

export const EmployeeValidationSchema = () => {
    return Yup.object().shape({
        name: Yup.string().required('Name is required!'),
        phone: Yup.string().required('Phone is required!'),
        aadhar_card_number: Yup.string().required('Aadhar Card Number is required!'),
        pan_card_number: Yup.string().required('Pan Card Number is required!'),
        address: Yup.string().required('Address is required!'),
        joining_date: Yup.string().required('Joining Date is required!'),
        salary: Yup.string().required('Salary is required!'),
        designation_id: Yup.string().required('Designation is required!'),
    });
};