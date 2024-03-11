import { Box, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { IColumn } from '../../models/base-type';
import React from 'react';
import orderService from '../../services/order-service';
import { toast } from 'react-toastify';
import { IOrderModel, IOrderProductModel } from '../../models/order';
import { TableRowsLoader } from '../../utils/commonFunctions';
import Shop from './../Shop/Shop';
import { DateUTCToLocalDateString } from '../../utils/dateFormat';

type ParamsType = {
    id?: string;
};

const OrderDetails = () => {
    const navigate = useNavigate();
    const { id }: ParamsType = useParams();

    const [orders, setOrders] = React.useState(null);
    const [orderProducts, setOrderProducts] = React.useState([]);
    const [loader, setLoader] = React.useState(false);

    const columns: Array<IColumn> = React.useMemo(
        () => [
            {
                name: 'No.',
                data: 'index',
            },
            {
                name: 'Product',
                data: 'productName',
            },
            {
                name: 'Company',
                data: 'CompanyName',
            },
            {
                name: 'Price',
                data: 'price',
            },
            {
                name: 'Quantity',
                data: 'quantity',
            },
            {
                name: 'Amount',
                data: 'amount',
            },
            {
                name: 'Description',
                data: 'description',
            },
        ],
        [],
    );

    React.useEffect(() => {
        (async function fetchOrderById() {
            getOrders();
        })();
        return () => {
            setOrders(null);
        };
    }, []);

    const getOrders = async () => {
        setLoader(true);
        await orderService
            .getOrderById(+id)
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    setLoader(false);
                    const responseData = response?.data?.data;
                    setOrders(responseData);
                    setOrderProducts(responseData?.order_products);
                } else {
                    setOrders([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    return (
        <section>
            <div className='flex justify-between items-center w-full mb-4'>
                <p className='text-2xl'>Order Details</p>
                <div className='flex justify-between items-center gap-4'>
                    <Button variant="contained" color='primary' className='text-white outlinedBtn' onClick={() => navigate(-1)}>
                        Back
                    </Button>
                </div>
            </div>

            <div className="flex-container grid grid-cols-2 gap-5 mb-5">
                <Box className="white-box p-5 rounded-xl bg-white">
                    <p className='text-base font-medium bg-[#165496] text-white p-2 rounded-md text-center'>Shop</p>

                    <div className="shop-detail-detail-card mt-3">
                        <table>
                            <tr><td className='font-medium'>Shop name</td><td className='px-2'>:</td><td>{orders?.shop?.shop_name ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Contact person name</td><td className='px-2'>:</td><td>{orders?.shop?.contact_person_name ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Contact number</td><td className='px-2'>:</td><td>{orders?.shop?.phone ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Address</td><td className='px-2'>:</td><td>{orders?.shop?.address ?? 'not available'}</td></tr>
                        </table>
                    </div>
                </Box>
                <Box className="white-box p-5 rounded-xl bg-white">
                    <p className='text-base font-medium bg-[#165496] text-white p-2 rounded-md text-center'>Order</p>

                    <div className="shop-detail-detail-card mt-3">
                        <table>
                            <tr><td className='font-medium'>Total amount</td><td className='px-2'>:</td><td>{orders?.amount ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Order date</td><td className='px-2'>:</td><td>{DateUTCToLocalDateString(orders?.created_at) ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Salesman</td><td className='px-2'>:</td><td>{orders?.salesman?.name ?? 'not available'}</td></tr>
                            <tr><td className='font-medium'>Status</td><td className='px-2'>:</td><td>{orders?.status ?? 'not available'}</td></tr>
                        </table>
                    </div>
                </Box>

            </div>


            <Box className="white-box p-5 rounded-xl bg-white">

                <TableContainer className="mb-2">
                    <Table className='main-table'>
                        <TableHead>
                            <TableRow>
                                {columns.map(
                                    (column: IColumn) => (
                                        <TableCell
                                            key={column?.data}
                                            width={column?.width}
                                            className={column?.className}
                                            sx={{ minWidth: column?.width }}
                                        >
                                            {column?.name}
                                        </TableCell>
                                    )
                                )}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loader ? <TableRowsLoader rowsNum={10} columnsNum={columns?.length} /> : orderProducts?.length > 0 ? (
                                orderProducts?.map((orderProduct: IOrderProductModel, index: number) => (
                                    <TableRow key={index} className="table-row" >
                                        <TableCell>{index + 1}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.product?.product_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.company_name ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.per_product_price ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.quantity ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.amount ?? ''}</TableCell>
                                        <TableCell className='capitalize'>{orderProduct?.product?.description ?? ''}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={8} className="noRecordFound">No Data Found</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>

            </Box>

        </section>
    )
}

export default OrderDetails
