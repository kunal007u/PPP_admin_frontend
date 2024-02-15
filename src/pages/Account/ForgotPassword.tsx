import React, { useRef } from 'react';
import '../../assets/style/login.css';
import { Field, Formik } from 'formik';
import { Button, Grid, IconButton, InputAdornment, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { toast } from 'react-toastify';
import { FormikInput, FormikInputOTP } from '../../shared/formik-fields';
import { IForgotPasswordModel } from '../../models/account';
import accountService from '../../services/account-service';
import { Routing } from '../../routes/routing';
import { IoIosArrowBack } from 'react-icons/io';
import { ForgotPasswordValidationSchema, OTPValidationSchema, ResetPasswordValidationSchema } from '../../validation/account';

enum ActionType {
    PhoneNumber,
    Otp,
    Password,
}

const ForgotPassword: React.FC = () => {
    const navigate = useNavigate();
    const phoneRef = useRef<IForgotPasswordModel>(null);
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
    const [actionType, setActionType] = React.useState(ActionType.PhoneNumber);

    const phoneState: IForgotPasswordModel = { phone: "" };

    const otpState: IForgotPasswordModel = {
        phone: phoneRef.current?.phone ?? '',
        otp: phoneRef.current?.otp ?? '',
        new_password: null,
        confirm_password: null,
    };

    const handleShowPassword = React.useCallback((show: boolean) => {
        setShowPassword(show);
    }, []);

    const showHidePassword = (show: boolean) => (
        <IconButton
            size="small"
            title={show ? "Hide" : "Show"}
            onClick={() => handleShowPassword(!show)}
            edge="end"
        >
            {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
        </IconButton>
    );

    const handleShowConfirmPassword = React.useCallback((show: boolean) => {
        setShowConfirmPassword(show);
    }, []);

    const showHideConfirmPassword = (show: boolean) => (
        <IconButton
            size="small"
            title={show ? "Hide" : "Show"}
            onClick={() => handleShowConfirmPassword(!show)}
            edge="end"
        >
            {showConfirmPassword ? <MdVisibilityOff /> : <MdVisibility />}
        </IconButton>
    );

    const handlePhoneNumberSubmit = async (values: IForgotPasswordModel) => {
        const value = {
            phone: `+91${values?.phone}`,
        };
        phoneRef.current = value
        await accountService
            .forgotPassword(value)
            .then((response) => {
                if (response?.data?.status) {
                    setActionType(ActionType.Otp);
                    toast.success(response?.data?.message)
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleOtpSubmit = async (values: IForgotPasswordModel) => {
        phoneRef.current = values
        await accountService
            .varifyOTP(values)
            .then((response) => {
                if (response?.data?.status) {
                    setActionType(ActionType.Password);
                    toast.success(response?.data?.message)
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handlePasswordSubmit = async (values: IForgotPasswordModel) => {
        await accountService
            .varifyOTP(values)
            .then((response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message)
                    navigate(Routing.Login)
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    return (
        <section className='login-section'>
            <div className="login-box">
                {actionType === ActionType.PhoneNumber && (
                    <Formik
                        initialValues={phoneState}
                        onSubmit={handlePhoneNumberSubmit}
                        validationSchema={ForgotPasswordValidationSchema}
                        validateOnBlur={false}
                        validateOnChange={true}
                        enableReinitialize={true}
                    >
                        {(props) => {
                            const { handleSubmit } = props;
                            return (
                                <form onSubmit={handleSubmit} noValidate autoComplete="off" className="login-form">
                                    <IconButton size="small" edge="start" onClick={() => navigate(Routing.Login)}>
                                        <IoIosArrowBack />
                                    </IconButton>
                                    <Typography variant="h4" color='secondary' className='mb-1 text-4xl font-bold text-center'>
                                        Forgot Password
                                    </Typography>
                                    <Typography variant="h6" color='primary' className='mb-8 w-[80%] m-auto text-center'>
                                        Enter your register mobile number to reset your password
                                    </Typography>
                                    <div className="actual-form">
                                        <Grid container spacing={3}>
                                            <Grid item xs={12}>
                                                <label className='mb-1 text-[#165496]'>Mobile Number</label>
                                                <Field
                                                    name="phone"
                                                    placeholder="1234567890"
                                                    maxLength={10}
                                                    component={FormikInput}
                                                />
                                            </Grid>
                                        </Grid>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            disableElevation
                                            type="submit"
                                            className="mt-7 w-full"
                                        >
                                            Continue
                                        </Button>
                                    </div>
                                </form>
                            );
                        }}
                    </Formik>
                )}
                {actionType === ActionType.Otp && (
                    <Formik
                        initialValues={otpState}
                        onSubmit={handleOtpSubmit}
                        validationSchema={OTPValidationSchema}
                        validateOnBlur={false}
                        validateOnChange={true}
                        enableReinitialize={true}
                    >
                        {(props) => {
                            const { values, handleSubmit, setFieldValue } = props;
                            return (
                                <form onSubmit={handleSubmit} noValidate autoComplete="off" className="login-form">
                                    <IconButton size="small" edge="start" onClick={() => setActionType(ActionType?.PhoneNumber)}>
                                        <IoIosArrowBack />
                                    </IconButton>
                                    <Typography variant="h4" color='secondary' className='mb-1 text-4xl font-bold text-center'>
                                        Forgot Password
                                    </Typography>
                                    <Typography variant="h6" color='primary' className='mb-8 w-[80%] m-auto text-center'>
                                        Enter 6 digit code that you received in your mobile number
                                    </Typography>
                                    <div className="actual-form">
                                        <Grid container spacing={3}>
                                            <Grid item xs={12}>
                                                <label className='mb-1 text-[#165496]'>6 digit code</label>
                                                <Field
                                                    name='otp'
                                                    value={values.otp}
                                                    numInputs={6}
                                                    inputType="number"
                                                    onChange={(value) => {
                                                        setFieldValue('otp', value);
                                                    }}
                                                    component={FormikInputOTP}
                                                />
                                            </Grid>
                                            <div className="text-end w-full text-slate-500 underline mt-1">
                                                <p className='text-sm'><span className='cursor-pointer' onClick={() => handlePhoneNumberSubmit(phoneRef.current)}>resend OTP?</span></p>
                                            </div>
                                        </Grid>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            disableElevation
                                            type="submit"
                                            className="mt-7 w-full"
                                        >
                                            Continue
                                        </Button>
                                    </div>
                                </form>
                            );
                        }}
                    </Formik>
                )}
                {actionType === ActionType.Password && (
                    <Formik
                        initialValues={otpState}
                        onSubmit={handlePasswordSubmit}
                        validationSchema={ResetPasswordValidationSchema}
                        validateOnBlur={false}
                        validateOnChange={true}
                        enableReinitialize={true}
                    >
                        {(props) => {
                            const { handleSubmit } = props;
                            return (
                                <form onSubmit={handleSubmit} noValidate autoComplete="off" className="login-form">
                                    <IconButton size="small" edge="start" onClick={() => setActionType(ActionType?.Otp)}>
                                        <IoIosArrowBack />
                                    </IconButton>
                                    <Typography variant="h4" color='secondary' className='mb-1 text-4xl font-bold text-center'>
                                        Reset Password
                                    </Typography>
                                    <Typography variant="h6" color='primary' className='mb-8 w-[80%] m-auto text-center'>
                                        Reset your passcode to login in your account
                                    </Typography>
                                    <div className="actual-form">
                                        <Grid container spacing={3}>
                                            <Grid item xs={12}>
                                                <label className='mb-1 text-[#165496]'>Password</label>
                                                <Field
                                                    type={showPassword ? "text" : "password"}
                                                    name="new_password"
                                                    placeholder="&#10033;&#10033;&#10033;&#10033;&#10033;&#10033;"
                                                    maxLength={10}
                                                    endAdornment={
                                                        <InputAdornment position="end">
                                                            {showPassword
                                                                ? showHidePassword(true)
                                                                : showHidePassword(false)}
                                                        </InputAdornment>
                                                    }
                                                    component={FormikInput}
                                                />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <label className='mb-1 text-[#165496]'>Confirm Password</label>
                                                <Field
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    name="confirm_password"
                                                    placeholder="&#10033;&#10033;&#10033;&#10033;&#10033;&#10033;"
                                                    maxLength={10}
                                                    endAdornment={
                                                        <InputAdornment position="end">
                                                            {showConfirmPassword
                                                                ? showHideConfirmPassword(true)
                                                                : showHideConfirmPassword(false)}
                                                        </InputAdornment>
                                                    }
                                                    component={FormikInput}
                                                />
                                            </Grid>
                                        </Grid>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            disableElevation
                                            type="submit"
                                            className="mt-7 w-full"
                                        >
                                            Submit
                                        </Button>
                                    </div>
                                </form>
                            );
                        }}
                    </Formik>
                )}
            </div>
        </section>
    )
}

export default ForgotPassword

