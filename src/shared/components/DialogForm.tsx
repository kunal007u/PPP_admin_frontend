import { Avatar, Breakpoint, Dialog, DialogTitle, IconButton, PaperProps, Typography } from '@mui/material';
import React from 'react';
import images from '../../assets/images';

interface IDialogFormProps {
    scroll?: 'body' | 'paper';
    maxWidth?: Breakpoint | false;
    openDialog?: boolean;
    title?: string;
    className?: string;
    bodyContent?: React.ReactNode;
    paperProps?: Partial<PaperProps>;
    disableEnforceFocus?: boolean;
    handleDialogClose?: () => void;
}

const DialogForm: React.FC<IDialogFormProps> = ({
    scroll,
    maxWidth,
    openDialog,
    handleDialogClose,
    title,
    className,
    bodyContent,
    disableEnforceFocus,
    paperProps,
}) => {
    return (
        <Dialog
            open={openDialog}
            onClose={(event, reason) => {
                if (reason !== 'backdropClick') {
                    handleDialogClose();
                }
            }}
            className={`dialog-box ${className}`}
            scroll={scroll}
            maxWidth={maxWidth}
            PaperProps={paperProps}
            disableEnforceFocus={disableEnforceFocus}
        >
            {title && (
                <DialogTitle>
                    <Typography
                        className="text-collapse"
                        dangerouslySetInnerHTML={{
                            __html: title,
                        }}
                    />
                    <IconButton size="small" className="close-action" onClick={handleDialogClose}>
                        <Avatar sx={{ width: 22, height: 22 }} src={images.IcCloseWhite} />
                    </IconButton>
                </DialogTitle>
            )}
            {bodyContent}
        </Dialog>
    );
};

export default DialogForm;
