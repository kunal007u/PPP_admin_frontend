import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type"
import { IProductModel } from "../category";
import { IEmployeesModel } from "../employee";
import { IShopModel } from "../route";

export interface IOrderModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number,
    order_products: IOrderProductModel[];
    bill_no :  string|number,
    amount: string,
    status: string,
    salesman: IEmployeesModel,
    shop: IShopModel;
}

export interface IOrderProductModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number,
    quantity: number,
    company_name: string,
    per_product_price: string,
    amount: string,
    product: IProductModel,
}