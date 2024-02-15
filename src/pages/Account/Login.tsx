import React from 'react';
import '../../assets/style/login.css';
import { Field, Formik } from 'formik';
import { Button, Grid, IconButton, InputAdornment, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { MdVisibility, MdVisibilityOff } from "react-icons/md";
import { toast } from 'react-toastify';
import { adminLogin, updatePermission } from '../../store/slices/authSlice';
import store from '../../store/store';
import { FormikInput } from '../../shared/formik-fields';
import { ILoginRequestModel, ILoginResponseModel } from '../../models/account';
import accountService from '../../services/account-service';
import { Routing } from '../../routes/routing';
import { ForgotPasswordValidationSchema, LoginValidationSchema } from '../../validation/account';

const Login: React.FC = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = React.useState(false);

    const initialState: ILoginRequestModel = {
        phone: '8200170255',
        password: 'admin@1234',
    };

    const handleShowPassword = React.useCallback((show: boolean) => {
        setShowPassword(show)
    }, []);

    const showHidePassword = (show: boolean) => (
        <IconButton size='small' onClick={() => handleShowPassword(!show)} edge="end">
            {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
        </IconButton>
    );

    const handleSubmit = async (values: ILoginRequestModel) => {
        const value = {
            phone: `+91${values?.phone}`,
            password: values?.password,
        }
        console.log("🚀 ~ handleSubmit ~ value:", value)
        await accountService
            .login(value)
            .then((response) => {
                const responseData: ILoginResponseModel = response?.data?.data;
                if (response?.data?.status) {
                    toast.success(response?.data?.message, {
                        autoClose: 1000,
                    });
                    handleRoutePermission();
                    dispatch(adminLogin(responseData));
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    store.subscribe(() => {
        const storeData = store.getState();

        if (storeData.UserData.permissions.length > 0) {
            navigate(storeData.UserData.permissions[0].route);
        }
    });

    const handleRoutePermission = async () => {
        await accountService
            .readPermission()
            .then((response) => {
                if (response?.data?.status) {
                    console.log("🚀 ~ .then ~ response?.data?.data:", response?.data?.data)
                    // dispatch(updatePermission(response?.data?.data));
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    return (
        <section className='login-section'>
            <div className="login-box">
                <Formik
                    initialValues={initialState}
                    onSubmit={handleSubmit}
                    validationSchema={ForgotPasswordValidationSchema}
                    validateOnBlur={false}
                    validateOnChange={true}
                    enableReinitialize={true}
                >
                    {(props) => {
                        const { handleSubmit } = props;
                        return (
                            <form onSubmit={handleSubmit} noValidate autoComplete="off" className="login-form">
                                <Typography variant="h4" color='secondary' className='mb-1 text-4xl font-bold text-center'>
                                    Let’s get Started
                                </Typography>
                                <Typography variant="h6" color='primary' className='mb-8 w-[80%] m-auto text-center'>
                                    Please enter your mobile number & password to login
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
                                        <Grid item xs={12}>
                                            <label className='mb-1 text-[#165496]'>Password</label>
                                            <Field
                                                type={showPassword ? "text" : "password"}
                                                name="password"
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
                                    </Grid>
                                    <div className="text-right text-slate-500 underline mt-4">
                                        <p className='text-sm'><span className='cursor-pointer' onClick={()=> navigate(Routing.ForgotPassword)}>Forgot Password?</span></p>
                                    </div>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        disableElevation
                                        type="submit"
                                        className="mt-7 w-full"
                                    >
                                        Login
                                    </Button>
                                </div>
                            </form>
                        );
                    }}
                </Formik>
            </div>
        </section>
    )
}

export default Login

