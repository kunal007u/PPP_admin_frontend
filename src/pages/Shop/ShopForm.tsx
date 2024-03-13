import React from 'react';
import { toast } from 'react-toastify';
import { ErrorMessage, Field, FieldArray, Formik } from 'formik';
import { Button, DialogActions, DialogContent, Grid } from '@mui/material';
import { FormikInput, FormikSelect } from '../../shared/formik-fields';
import { generatePayload } from '../../utils/commonFunctions';
import { IRouteModel, IShopModel } from '../../models/route';
import shopService from '../../services/shop-service';
import { IEmployeesModel } from '../../models/employee';
import routeService from '../../services/route-service';
import employeeService from '../../services/employee-service';
import { MdDeleteForever } from 'react-icons/md';
import { FaPlusCircle } from 'react-icons/fa';
import { ICategoryModel } from '../../models/category';
import categoryService from '../../services/category-service';
import { ShopValidationSchema } from '../../validation/shop';

interface ShopFormProps {
    shop: IShopModel;
    onShopAdd?: () => void;
    handleDialogClose: () => void;
}

const ShopForm: React.FC<ShopFormProps> = ({ shop, onShopAdd, handleDialogClose }) => {
    const [routes, setRoutes] = React.useState([]);
    const [salesmans, setSalesmans] = React.useState([]);
    const [categories, setCategories] = React.useState([]);

    const initialState: IShopModel = {
        id: null,
        target: [
            {
                target: '',
                category: 0,
            }
        ],
        shop_name: '',
        address: '',
        phone: '',
        contact_person_name: '',
        lat: '',
        long: '',
        route: 0,
        salesman: 0,
    };

    const getData = () => shop || initialState;

    React.useEffect(() => {
        (async function fetchResults() {
            getRoutes();
            getSalesmans();
            getCategories();
        })();
        return () => {
            setRoutes([])
            setSalesmans([])
        }
    }, []);

    const getRoutes = async () => {
        await routeService
            .getAllRoutesForDD()
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setRoutes(responseData);
                } else {
                    setRoutes([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const getSalesmans = async () => {
        await employeeService
            .getAllSalesmansForDD()
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setSalesmans(responseData);
                } else {
                    setSalesmans([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const getCategories = async () => {
        await categoryService
            .getAllCategoriesForDD()
            .then((response) => {
                const { status } = response?.data;
                if (status) {
                    const responseData = response?.data?.data;
                    setCategories(responseData);
                } else {
                    setCategories([]);
                }
            })
            .catch((error: Error) => toast.error(error?.message));
    };

    const handleSubmit = async (value: IShopModel) => {
        const updatePayload = generatePayload(shop, value);
        if (shop?.id) {
            await shopService
                .updateShop(shop?.id, updatePayload)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onShopAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        } else {
            await shopService
                .createShop(value)
                .then((response) => {
                    const { status, message } = response?.data;
                    if (status) {
                        onShopAdd();
                        handleDialogClose();
                        toast.success(message);
                    }
                })
                .catch((error: Error) => toast.error(error?.message));
        }
    };

    return (
        <Formik
            initialValues={getData()}
            onSubmit={handleSubmit}
            validationSchema={ShopValidationSchema}
            enableReinitialize={true}
            validateOnBlur={false}
            validateOnChange={true}
        >
            {(props) => {
                const { values, setFieldValue, handleSubmit } = props;
                return (
                    <form onSubmit={handleSubmit} noValidate>
                        <DialogContent>
                            <Grid container spacing={3}>
                            <Grid item xs={6}>
                                    <label>Select Route</label>
                                    <Field
                                        placeholder="Select Route"
                                        name="route"
                                        value={values?.route}
                                        defaultOption
                                        options={routes?.map((route: IRouteModel) => ({
                                            title: route?.route_name,
                                            value: route?.id,
                                        }))}
                                        onChange={(event) => setFieldValue('route', event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Select SalesMan</label>
                                    <Field
                                        placeholder="Select SalesMan"
                                        name="salesman"
                                        value={values?.salesman}
                                        defaultOption
                                        options={salesmans?.map((salesman: IEmployeesModel) => ({
                                            title: salesman?.name,
                                            value: salesman?.id,
                                        }))}
                                        onChange={(event) => setFieldValue("salesman", event.target?.value)}
                                        component={FormikSelect}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <label>Shop Name</label>
                                    <Field
                                        placeholder="Shop Name"
                                        name="shop_name"
                                        value={values?.shop_name}
                                        onChange={(event) => setFieldValue("shop_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <label>Conatct Person Name</label>
                                    <Field
                                        placeholder="Conatct Person Name"
                                        name="contact_person_name"
                                        value={values?.contact_person_name}
                                        onChange={(event) => setFieldValue("contact_person_name", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <label>Phone</label>
                                    <Field
                                        placeholder="Phone"
                                        name="phone"
                                        maxLength={10}
                                        value={values?.phone}
                                        onChange={(event) => setFieldValue("phone", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <label>Address</label>
                                    <Field
                                        placeholder="Address"
                                        name="address"
                                        multiline
                                        maxRows={4}
                                        minRows={4}
                                        value={values?.address}
                                        onChange={(event) => setFieldValue("address", event.target?.value)}
                                        component={FormikInput}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <Grid item xs={12}>
                                        <label>Latitude</label>
                                        <Field
                                            placeholder="Latitude"
                                            name="lat"
                                            value={values?.lat}
                                            onChange={(event) => setFieldValue("lat", event.target?.value)}
                                            component={FormikInput}
                                        />
                                    </Grid>
                                    <Grid item xs={12} className='mt-3'>
                                        <label>Longitude</label>
                                        <Field
                                            placeholder="Longitude"
                                            name="long"
                                            value={values?.long}
                                            onChange={(event) => setFieldValue("long", event.target?.value)}
                                            component={FormikInput}
                                        />
                                    </Grid>
                                </Grid>
                             
                                <Grid item xs={12}>
                                    <div className='text-xl font-bold mb-3'>Shop Targets</div>
                                    <FieldArray
                                        name="target"
                                        render={(arrayHelpers) => (
                                            <>
                                                {values?.target?.map((target, index) => {
                                                    return <Grid container spacing={3} key={index} className='mb-3 items-end'>
                                                        <Grid item xs={5}>
                                                            <label>Target</label>
                                                            <Field
                                                                name={`target.${index}.target`}
                                                                placeholder="Target"
                                                                value={values?.target[index]?.target}
                                                                onChange={(event) => setFieldValue(`target.${index}.target`, event.target?.value)}
                                                                component={FormikInput}
                                                            />
                                                            <ErrorMessage name={`target.${index}.target`} component="p" className="error-message" />
                                                        </Grid>
                                                        <Grid item xs={4}>
                                                            <label>Select Category</label>
                                                            <Field
                                                                name={`target.${index}.category`}
                                                                placeholder="Select Category"
                                                                value={values?.target[index]?.category}
                                                                defaultOption
                                                                options={categories?.map((category: ICategoryModel) => ({
                                                                    title: category?.category_name,
                                                                    value: category?.id,
                                                                }))}
                                                                onChange={(event) => setFieldValue(`target.${index}.category`, event.target?.value)}
                                                                component={FormikSelect}
                                                            />
                                                            <ErrorMessage name={`target.${index}.category`} component="p" className="error-message" />
                                                        </Grid>
                                                        <Grid item xs={3} className='flex gap-3'>
                                                            {index > 0 && (
                                                                <button
                                                                    type="button"
                                                                    className='flex items-center gap-2 bg-[#ed008c] p-3 rounded-lg text-white'
                                                                    onClick={() => arrayHelpers.remove(index)}
                                                                >
                                                                    <MdDeleteForever className='text-xl' />
                                                                </button>
                                                            )}
                                                            {values?.target?.length === (index + 1) && (
                                                                <Button
                                                                    variant="contained"
                                                                    color="secondary"
                                                                    disabled={categories?.length === (index + 1)}
                                                                    type="button"
                                                                    className='outlinedBtn'
                                                                    onClick={() => arrayHelpers.push({ target: '', category: 0 })}
                                                                >
                                                                    <FaPlusCircle className='text-white mr-2' /> Add More
                                                                </Button>
                                                            )}
                                                        </Grid>
                                                    </Grid>
                                                })}
                                            </>
                                        )}
                                    />
                                </Grid>
                            </Grid>
                        </DialogContent>
                        <DialogActions>
                            <Button variant="contained" type="submit" className='w-full outlinedBtn'>
                                {shop?.id ? 'Update' : 'Add'}
                            </Button>
                        </DialogActions>
                    </form>
                );
            }}
        </Formik >
    )
}

export default ShopForm
