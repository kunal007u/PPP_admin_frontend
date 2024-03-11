import { IBaseCreateRequest, IBaseUpdateRequest } from "../base-type";
import { IDesignationModel } from "../designation";

export interface IEmployeesModel extends IBaseCreateRequest, IBaseUpdateRequest {
    id: number;
    name: string;
    address: string;
    phone: string;
    aadhar_card_number: string;
    pan_card_number: string;
    joining_date: Date | string;
    salary: string;
    photo: string;
    is_active?: boolean;
    designation: IDesignationModel | number;
    designation_name?: string;
}



