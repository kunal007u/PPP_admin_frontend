import * as Yup from 'yup';

export const LoginValidationSchema = () => {
    return Yup.object().shape({
        phone: Yup.string().min(10, 'Mobile Number must be 10 character length!').required('Mobile Number is required!'),
        password: Yup.string().min(6, 'Password must be 6 character length!').required('Password is required!'),
    });
};

export const ForgotPasswordValidationSchema = () => {
    return Yup.object().shape({
        phone: Yup.string().min(10, 'Mobile Number must be 10 character length!').required('Mobile Number is required!'),
    });
};

export const OTPValidationSchema = () => {
    return Yup.object().shape({
        otp: Yup.string().min(6, 'OTP must be 6 character length!').required('OTP is required!'),
    });
};

export const ResetPasswordValidationSchema = () => {
    return Yup.object().shape({
        new_password: Yup.string().min(6, 'New Password must be 6 character length!').required('New Password is required!'),
        confirm_password: Yup.string()
            .oneOf([Yup.ref('new_password'), null], 'New Password and Confirm New Password must match.')
            .required('Confirm Password is required!'),
    });
};

// export const ChangePasswordValidationSchema = () => {
//     return Yup.object().shape({
//         oldPassword: Yup.string()
//             .required('Old Password is a required!')
//             .min(6, 'Old Password must be 6 character length!'),
//         password: Yup.string().required('Password is a required!').min(6, 'Password must be 6 character length!'),
//         confirmPassword: Yup.string()
//             .required('Confirm Password is a required!')
//             .min(6, 'Confirm Password must be 6 character length!')
//             .oneOf([Yup.ref('password'), null], 'New Password and Confirm Password must match.'),
//     });
// };

// export const UserChangePasswordValidationSchema = () => {
//     return Yup.object().shape({
//         password: Yup.string().required('Password is a required!').min(6, 'Password must be 6 character length!'),
//         confirmPassword: Yup.string()
//             .required('Confirm Password is a required!')
//             .min(6, 'Confirm Password must be 6 character length!')
//             .oneOf([Yup.ref('password'), null], 'New Password and Confirm Password must match.'),
//     });
// };

// export const AdminUserValidationSchema = () => {
//     return Yup.object().shape({
//         password: Yup.string().min(6, 'Password must be 6 character length!').required('Password is required!'),
//         userName: Yup.string().required('User Name is required!'),
//         fullName: Yup.string().required('Full Name is required!'),
//         confirmPassword: Yup.string().required('Confirm Password is a required!')
//             .min(6, 'Confirm Password must be 6 character length!')
//             .oneOf([Yup.ref('password'), null], 'New Password and Confirm Password must match.'),
//     });
// };

// export const AdminUserDetailsValidationSchema = () => {
//     return Yup.object().shape({
//         password: Yup.string().min(6, 'Password must be 6 character length!').required('Password is required!'),
//         userName: Yup.string().required('User Name is required!'),
//         fullName: Yup.string().required('Full Name is required!'),
//         roleId: Yup.number().nullable().required('Role is required!').moreThan(0, 'Role is required!'),
//     });
// };

// export const AdminOTPValidationSchema = () => {
//     return Yup.object().shape({
//         otp: Yup.string().required('OTP is required!'),
//     });
// };

// export const AdminSignUpValidationSchema = () => {
//     return Yup.object().shape({
//         phoneNumber: Yup.string().required('Phone number is required!'),
//     });
// };
