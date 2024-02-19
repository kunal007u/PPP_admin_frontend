import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { IApplicationState } from '../store/state/app-state';
import { Modules } from '../shared/enums/modules';
import accountService from '../services/account-service';
import { Routing } from '../routes/routing';
import { adminLogout } from '../store/slices/authSlice';
import { toast } from 'react-toastify';
import images from '../assets/images';
import { Avatar, Collapse, List, MenuItem, Typography } from '@mui/material';
import { ISidebarData, sidebarRoutes } from '../shared/constants/sidebar-data';
import '../assets/style/sidebar.css';

const Sidebar = () => {
  const userData = useSelector((x: IApplicationState) => x?.UserData);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeMenu, setActiveMenu] = React.useState<string>('');

  const [isHoverd, setIsHoverd] = React.useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = React.useState<boolean>(true);

  const handleMenuOpen = (menu: string) => {

    if (activeMenu !== menu) {
      setActiveMenu(menu);
      if (!sidebarOpen) {
        setSidebarOpen(true);
      }
    }
    else if (sidebarOpen) setActiveMenu('');
    else setActiveMenu('');

  }

  React.useEffect(() => {
    if (sidebarOpen) {
      setActiveMenu(activeMenu)
    } else {
      setActiveMenu('')
    }
  }, [sidebarOpen]);

  // React.useEffect(() => {
  //   if (location?.pathname?.includes(Routing.Analytics)) {
  //     setActiveMenu(Modules.Analytics)
  //   } else if (location?.pathname?.includes(Routing.Payment)) {
  //     setActiveMenu(Modules.Payment)
  //   } else if (location?.pathname?.includes(Routing.Settings)) {
  //     setActiveMenu(Modules.Settings)
  //   }

  // }, [location?.pathname]);

  return (
    <aside className='h-[100vh] bg-[#165496]' >
      <div className="flex p-5 gap-4 w-full rounded-logo-container">
        <div className="bg-white h-[60px] min-w-[60px] max-w-[60px] rounded-full flex p-1 ">
          <img src={images?.IcLogo} alt='Logo' />
        </div>
        <div className="w-[130px] flex">
          <img src={images?.IcLogoName} alt='LogoName' />
        </div>
      </div>
      <div className='flex justify-between flex-col'>
        <ul className="main-navigation">
          {userData?.permissions?.map((menu: ISidebarData, index) => {
            return (
              <MenuItem
                key={index}
                className={`nav-link ${menu?.childs?.length > 0 ? "has-menu" : ""} ${activeMenu === menu?.module ? "open" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleMenuOpen(menu?.module)
                }}
              >
                <NavLink
                  className="nav-item"
                  to={menu?.route ? menu?.route : '/'}
                  onClick={(e) => {
                    if (menu?.childs?.length > 0) e.preventDefault();
                  }}
                >
                  <Avatar className="nav-icon" variant="square" src={menu?.icon} />
                  <span>{menu?.name}</span>
                  {menu?.childs?.length > 0 && (<span className='dropdown-arrow'></span>)}
                </NavLink>
                {/* {menu?.childs?.length > 0 && (
                    <Collapse
                      in={Boolean(activeMenu === menu?.module) && sidebarOpen}
                      timeout={{ enter: 200, exit: 50 }}
                      unmountOnExit
                      className="nested-menu"
                    >
                      <List component="ul" disablePadding>
                        {menu?.childs?.map((childMenu: ISidebarData, index) => (
                          <MenuItem
                            className={`nav-link`}
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            key={index}
                          >
                            <NavLink
                              end
                              // title={showTitle && childMenu?.name}
                              className="nav-item child-menu-nav-item"
                              to={childMenu?.route ? childMenu?.route : '/'}
                              onClick={(e) => {
                                if (childMenu?.childs?.length > 0) e.preventDefault();
                              }}
                            >
                              <Avatar className="nav-icon" variant="square" src={childMenu?.icon} />
                              <span>{childMenu?.name}</span>
                            </NavLink>
                          </MenuItem>
                        ))}
                      </List>
                    </Collapse>
                  )} */}

              </MenuItem>
            )
          })}
        </ul>
      </div>

    </aside >
  )
}

export default Sidebar
