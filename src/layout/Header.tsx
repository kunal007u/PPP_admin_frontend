import React from 'react'
import accountService from '../services/account-service';
import { Routing } from '../routes/routing';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import '../assets/style/header.css'
import { AppBar, Avatar, Grid, IconButton, MenuItem, Popover, Toolbar, Typography } from '@mui/material';
import images from '../assets/images';
import { IApplicationState } from '../store/state/app-state';
import { useNavigate } from 'react-router-dom';
import { adminLogout } from '../store/slices/authSlice';
import DialogForm from '../shared/components/DialogForm';
import { MdLock, MdPassword } from 'react-icons/md';

const removeAll = () => {
  document.body.classList.remove('show-search');
  document.body.classList.remove('show-sidebar');
};
function stringAvatar(name) {
  const a =
    name?.split(' ').length >= 2
      ? `${name?.split(' ')[0][0]}  ${name?.split(' ')[1][0]}`
      : name?.split(' ').length >= 1
        ? `${name?.split(' ')[0][0]}`
        : '';
  return a;
}

export const toggleSidebar = () => {
  let sidebar = document.getElementsByClassName('hide-sidebar');
  if (sidebar.length > 0) {
    document.body.classList.remove('hide-sidebar');
  } else {
    document.body.classList.add('hide-sidebar');

  }

};

const Header = () => {
  const userData = useSelector((state: IApplicationState) => state?.UserData);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [openDialog, setOpenDialog] = React.useState(false);
  const [userAnchorEl, setUserAnchorEl] = React.useState(null);

  const openUser = Boolean(userAnchorEl);

  React.useEffect(() => {
    const updateWindowOnResize = () => {
      if (window.innerWidth < 900) {
        document.body.classList.remove('show-search');
        document.body.classList.remove('show-sidebar');
      }
    };
    window.addEventListener('resize', updateWindowOnResize);
    return () => window.removeEventListener('resize', updateWindowOnResize);
  }, []);

  const handleUserOpen = (event) => setUserAnchorEl(event.currentTarget);
  const handleUserClose = () => setUserAnchorEl(null);
  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);

  const handleLogoutClick = async () => {
    await accountService
      .logout()
      .then(async () => {
        await dispatch(await adminLogout());
        navigate(Routing.Login);
      })
      .catch((error: Error) => toast.error(error?.message));
  };

  React.useEffect(() => {
    window.addEventListener('unload', handleTabClosing)
    return () => {
      window.removeEventListener('unload', handleTabClosing)
    }
  })

  const handleTabClosing = () => {
    handleLogoutClick()
  }
  return (
    <div className='header bg-white'>
      <IconButton
        className="hover:bg-transparent"
        size="medium"
        edge="start"
        color="inherit"
        onClick={toggleSidebar}
      >
        <Avatar className='side-menu' variant="circular" >
          <img src={images.IcHamburgDefault} />
        </Avatar>
      </IconButton>
      <IconButton
        className={``}
        size="medium"
        edge="start"
        color="inherit"
        onClick={handleUserOpen}
      >
        <Avatar variant="circular" sx={{ width: 30, height: 30 }}>
          {stringAvatar(userData?.name ? userData?.name : 'A B')}
        </Avatar>
      </IconButton>
      <Popover
        anchorEl={userAnchorEl}
        open={openUser}
        onClose={handleUserClose}
        PaperProps={{
          className: 'abc',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <div className="header">
          <Typography variant="body1" className="light-text fw-300 mb-2p">
            Welcome,
          </Typography>
          <Typography variant="body1">
            {userData?.name ? userData?.name : 'Admin'}
          </Typography>
        </div>
        <ul>
          {userData?.designation === 'admin' && (
            <MenuItem
              className="usermenu"
              onClick={() => {
                handleDialogOpen();
                handleUserClose();
              }}
            >
              <IconButton className="icon">
                <MdPassword color="primary" />
              </IconButton>

              <Typography variant="body1">Change Password</Typography>
            </MenuItem>
          )}

          <MenuItem className="usermenu" onClick={handleLogoutClick}>
            <IconButton className="icon">
              <MdLock color="primary" />
            </IconButton>
            <Typography variant="body1">Logout</Typography>
          </MenuItem>
        </ul>
      </Popover>
      {/* <DialogForm
        scroll="body"
        maxWidth="sm"
        title="Change Password"
        openDialog={openDialog}
        handleDialogClose={handleDialogClose}
      bodyContent={<ChangePassword handleDialogClose={handleDialogClose} />}
      /> */}
    </div>
  )
}

export default Header
