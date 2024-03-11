import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Avatar,
    Typography,
    Breakpoint,
} from '@mui/material';
import images from '../../assets/images';
import React from 'react';

interface IConfirmDialogProps {
    openDialog?: boolean;
    title?: string;
    message?: React.ReactNode;
    className?: string;
    value?: any;
    maxWidth?: Breakpoint | false;
    handleDialogClose?: () => void;
    handleSuccess?: () => void;
}

const ConfirmDialog: React.FC<IConfirmDialogProps> = ({
    openDialog,
    title,
    message,
    className,
    value,
    maxWidth,
    handleSuccess,
    handleDialogClose,
}) => {
    return (
        <Dialog open={openDialog} scroll="paper" maxWidth={maxWidth} onClose={handleDialogClose}>
            <DialogTitle className='DialogTitle'>
                {title}
                <IconButton size="small" className="close-action" onClick={handleDialogClose}>
                    <Avatar sx={{ width: 22, height: 22 }} src={images.IcCloseWhite} />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <Typography variant="body1" className="lnh-22 mb-1">
                    {message}
                </Typography>
            </DialogContent>
            <DialogActions className={className}>
                <Typography variant="h4" className="fw-500 mb-1 mr-8">
                    {value}
                </Typography>
                <Button variant="outlined" color="primary" onClick={handleDialogClose} title="Cancel" className='outlinedBtn'>
                    Cancel
                </Button>
                <Button variant="contained" color="primary" onClick={handleSuccess} title="Confirm" className='outlinedBtn'>
                    Confirm
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ConfirmDialog;
