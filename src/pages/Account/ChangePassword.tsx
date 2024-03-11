import { Button, DialogActions, DialogContent, Grid, IconButton, InputAdornment } from '@mui/material';
import { Field, Formik } from 'formik';
import React from 'react';
import accountService from '../../services/account-service';
import { toast } from 'react-toastify';
import { FormikInput } from '../../shared/formik-fields';
import { IChangePasswordModel } from '../../models/account';
import { ChangePasswordValidationSchema } from '../../validation/account';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

interface IChangePasswordProps {
    handleDialogClose: () => void;
}

const ChangePassword: React.FC<IChangePasswordProps> = ({ handleDialogClose }) => {
    const [showPassword, setShowPassword] = React.useState({
        old: false,
        new: false,
        confirm: false,
    });

    const initialValues: IChangePasswordModel = {
        old_password: '',
        new_password: '',
        confirm_password: '',
    };

    const getData = () => initialValues;

    const handleShowPassword = React.useCallback(
        (name: string, show: boolean) => {
            setShowPassword({ ...showPassword, [name]: show });
        },
        [showPassword],
    );

    const showHidePassword = (name: string, show: boolean) => (
        <IconButton title={show ? 'Hide' : 'Show'} onClick={() => handleShowPassword(name, !show)} edge="end">
            {showPassword[name] ? <MdVisibilityOff /> : <MdVisibility />}
        </IconButton>
    );

    const handleSubmit = async (values: IChangePasswordModel) => {
        await accountService
            .changePassword(values)
            .then((response) => {
                if (response?.data?.status) {
                    toast.success(response?.data?.message);
                    handleDialogClose();
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            validationSchema={ChangePasswordValidationSchema}
            enableReinitialize={true}
            validateOnBlur={false}
            validateOnChange={true}
        >
            {(props) => {
                const { handleSubmit } = props;

                return (
                    <form onSubmit={handleSubmit} noValidate>
                        <DialogContent>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <label className='mb-1 text-[#165496]'>Old Password</label>
                                    <Field
                                        type={showPassword?.old ? 'text' : 'password'}
                                        name="old_password"
                                        placeholder="&#10033;&#10033;&#10033;&#10033;&#10033;&#10033;"
                                        maxLength={10}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                {showPassword?.old
                                                    ? showHidePassword('old', true)
                                                    : showHidePassword('old', false)}
                                            </InputAdornment>
                                        }
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label className='mb-1 text-[#165496]'>New Password</label>
                                    <Field
                                        type={showPassword?.new ? 'text' : 'password'}
                                        name="new_password"
                                        placeholder="&#10033;&#10033;&#10033;&#10033;&#10033;&#10033;"
                                        maxLength={10}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                {showPassword?.new
                                                    ? showHidePassword('new', true)
                                                    : showHidePassword('new', false)}
                                            </InputAdornment>
                                        }
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <label className='mb-1 text-[#165496]'>Confirm Password</label>
                                    <Field
                                        type={showPassword?.confirm ? 'text' : 'password'}
                                        name="confirm_password"
                                        placeholder="&#10033;&#10033;&#10033;&#10033;&#10033;&#10033;"
                                        maxLength={10}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                {showPassword?.confirm
                                                    ? showHidePassword('confirm', true)
                                                    : showHidePassword('confirm', false)}
                                            </InputAdornment>
                                        }
                                        component={FormikInput}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button
                                variant="contained"
                                color="primary"
                                disableElevation
                                type="submit"
                                className='outlinedBtn w-full'
                            >
                                Change Password
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik>
    );
};

export default ChangePassword;

