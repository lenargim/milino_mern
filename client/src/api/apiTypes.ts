import {SortAdminUsers} from "../Components/Profile/ProfileAdmin";
import {CartOrder} from "../helpers/cartTypes";
import {MaybeNull, MaybeUndefined} from "../helpers/productTypes";


export type UserBasicTypesType = 'designer' | 'manager'
export type UserAllTypesType = UserBasicTypesType|'admin'
export type UserTypesType = MaybeUndefined<UserAllTypesType>

export type UserDataType = {
    name: string,
    email: string,
    company: string,
    additional_emails: string[],
    phone: string,
    website: string,
    user_type: UserTypesType,
}

export interface SignUpType extends UserDataType {
    password: string
}

export interface SignUpFrontType extends SignUpType {
    compare: string
}


export type UserManagerDataType = {
    name: string,
    email: string,
}
export interface UserType extends UserDataType {
    _id: string,
    is_active: boolean,
    is_active_in_constructor: boolean,
    has_archives: boolean,
    createdAt: Date,
    constructor_id: string,
    manager_id: MaybeNull<UserManagerDataType>
}

export interface UserAndTokenType extends UserType {
    token: string
}

export interface UserTypeCheckout {
    name: string,
    company: string,
    email: string,
    phone: string,
    room_name: string,
    delivery: string
}

export interface EditProfileType {
    _id: string,
    name: string,
    company: string,
    phone: string,
    password: string,
    compare: string,
    // website?: string
    additional_emails: string[],
}

export type EditProfileAPIType = Omit<EditProfileType, "compare">;

export type LogInType = {
    email: string,
    password: string
}

export type OrderTypeAPI = {
    user: string,
    room_id: string,
    name: string,
    purchase_order_id: string,
    purchase_order_name: string,
    cart: CartOrder[],
    total: number,
    createdAt: Date
}

export type AdminUsersRes = {
    users: AdminUsersType[],
    sort: SortAdminUsers,
    page: number,
    totalUsersCount: number,
    resultsPerPage: number

}

export type AdminUsersType = {
    _id: string,
    createdAt: Date,
    company: string,
    email: string,
    name: string,
    is_active: boolean,
    is_active_in_constructor: boolean,
    is_cart_filled: boolean,
    user_type: UserBasicTypesType
}