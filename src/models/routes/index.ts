export interface IRoutesModel {
    id: number;
    route_name: string;
    priority: number;
    childRoute?: IRoutesModel[];
}
