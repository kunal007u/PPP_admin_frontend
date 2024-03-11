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

export const ChangePasswordValidationSchema = () => {
    return Yup.object().shape({
        old_password: Yup.string()
            .required('Old Password is a required!')
            .min(6, 'Old Password must be 6 character length!'),
        new_password: Yup.string().required('Password is a required!').min(6, 'Password must be 6 character length!'),
        confirm_password: Yup.string()
            .required('Confirm Password is a required!')
            .min(6, 'Confirm Password must be 6 character length!')
            .oneOf([Yup.ref('password'), null], 'New Password and Confirm Password must match.'),
    });
};