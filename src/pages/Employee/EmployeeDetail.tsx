import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import employeeService from '../../services/employee-service';
import { toast } from 'react-toastify';
import { IEmployeesModel } from '../../models/employee';
import { Box, Button } from '@mui/material';
import '../../assets/style/employeeDetail.css'
import { SlLocationPin } from "react-icons/sl";
import { DateUTCToLocalDateString } from '../../utils/dateFormat';
import images from '../../assets/images';


type ParamsType = {
    id?: string;
};

const EmployeeDetail = ({ setOpenEmployeeDialog, employeeId }) => {
    const navigate = useNavigate();
    const { id }: ParamsType = useParams();
    const [employee, setEmployee] = React.useState(null);
    console.log("🚀 ~ EmployeeDetail ~ employee:", employeeId)
    const [openConfirmDialog, setOpenConfirmDialog] = React.useState(false);

    const handleConfirmDialogOpen = () => setOpenConfirmDialog(true);
    const handleConfirmDialogClose = () => setOpenConfirmDialog(false);

    React.useEffect(() => {
        (async function fetchEmployee() {
            getEmployeeById();
        })();
    }, []);

    const getEmployeeById = async () => {
        await employeeService
            .getEmployeeById(+employeeId)
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData: IEmployeesModel = response?.data?.data;
                    setEmployee(responseData);
                } else {
                    setEmployee(null);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleActiveDeactiveEmployeeClick = async () => {
        handleConfirmDialogOpen();
    };

    const handleActiveDeactiveEmployeeConfirm = () => {
        const requestbody = { is_active: !employee?.is_active }
        handleActiveDeactiveEmployee(employee?.id, requestbody);
        handleConfirmDialogClose();
    };

    const handleActiveDeactiveEmployee = async (id: number, requestbody) => {
        await employeeService
            .activeDeactiveEmployee(id, requestbody)
            .then(async (response) => {
                if (response?.data?.status) {
                    getEmployeeById()
                    toast.success(response?.data?.message);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    }

    return (
        <section className='p-3'>
            <Box className="white-box p-5 rounded-xl bg-white">
                <div className="employee-detail-card">
                    <div className="employee-profile-img">
                        <img src={employee?.photo ?? images?.ProfileBg} alt="profile-img" />
                    </div>

                    <div className="employee-detail-content">
                        <h2>{employee?.name ?? 'Not Available'}</h2>
                        <p>{employee?.designation?.designation_name ?? 'Not Available'}</p>
                        <div className="location-detail mt-5 flex align-top gap-2">
                            <SlLocationPin className='pin-icon' />
                            <h6>{employee?.address ?? 'Not Available'}</h6>
                        </div>
                    </div>
                </div>
            </Box>

            <Box className="white-box p-5 rounded-xl bg-white mt-3">
                <div className="employee-document-detail-card">
                    <table>
                        <tr><td><b>Joining Date</b></td><td className='px-2'>:</td><td>{DateUTCToLocalDateString(employee?.joining_date) ?? 'not available'}</td></tr>
                        <tr><td><b>Mobile Number</b></td><td className='px-2'>:</td><td>{employee?.phone ?? 'Not Available'}</td></tr>
                        <tr><td><b>Addhar Number</b></td><td className='px-2'>:</td><td>{employee?.aadhar_card_number ?? 'Not Available'}</td></tr>
                        <tr><td><b>Pan Number</b></td><td className='px-2'>:</td><td>{employee?.pan_card_number ?? 'Not Available'}</td></tr>
                        <tr><td><b>Salary</b></td><td className='px-2'>:</td><td>{employee?.salary ?? 'Not Available'}</td></tr>
                    </table>
                </div>
            </Box>

        </section >
    )
}

export default EmployeeDetail
