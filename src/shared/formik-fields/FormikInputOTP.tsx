import React from 'react';
import _ from 'lodash';
import { FormControl, FormHelperText } from '@mui/material';
import OtpInput from 'react-otp-input';
import './custom.css'

const FormikInputOTP = ({ field: { ...fields }, form: { touched, errors }, ...props }): React.ReactNode => {
    const { numInputs, inputType = true, hasObject = false, className, onChange, value, ...rest } = props;
    const error = Boolean(_.get(touched, fields?.name) && _.get(errors, fields?.name));
    const getError = () => {
        let errorString = errors;
        fields?.name?.split('.').map((name) => (errorString = errorString[name]));
        return errorString;
    };

    return (
        <FormControl error={error} fullWidth className={`reset-css ${className}`}>
            <OtpInput
                numInputs={numInputs}
                inputType={inputType}
                onChange={onChange}
                value={value}
                shouldAutoFocus={true}
                renderSeparator={<span> &nbsp; &nbsp; &nbsp; &nbsp;</span>}
                renderInput={(props) => <input {...props} />}
                inputStyle={'otp-field'}
                containerStyle={`otp-container`}
            />
            {error && <FormHelperText error>{error && (hasObject ? getError() : errors[fields?.name])}</FormHelperText>}{' '}
        </FormControl>
    );
};

export default FormikInputOTP;
