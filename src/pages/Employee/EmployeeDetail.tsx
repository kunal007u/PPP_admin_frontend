import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import employeeService from '../../services/employee-service';
import { toast } from 'react-toastify';
import { IEmployeesModel } from '../../models/employee';

type ParamsType = {
    id?: string;
};

const EmployeeDetail = () => {
    const navigate = useNavigate();
    const { id }: ParamsType = useParams();
    const [employee, setEmployee] = React.useState(null);
    console.log("🚀 ~ EmployeeDetail ~ employee:", employee)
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
            .getEmployeeById(+id)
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
        const requestbody = {is_active: !employee?.is_active}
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
        <div>

        </div>
    )
}

export default EmployeeDetail
