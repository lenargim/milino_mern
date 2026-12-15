import {AlProfileType} from "../Components/CustomPart/CustomPartAlumProfile";
import {golaProfileType} from "../Components/CustomPart/CustomPartGolaProfile";
import {
    DoorAccessoryAPIType,
    DrawerAccessoriesType,
    GrooveAPIType, HingesOrHolesTypesType,
    RTAClosetAPIType
} from "../Components/CustomPart/CustomPart";
import {
    ClosetAccessoriesTypes,
    cornerTypes, CustomPartMaterialsArraySizeLimitsType, FinishSidesTypes, GlassAndMirrorTypes, GlassNamesTypes,
    hingeTypes, JeweleryInsertsType,
    MaybeEmpty,
    ProductApiType, ProductOptionsType,
    productTypings
} from "./productTypes";
import {BorderType, ledAlignmentType} from "../Components/Product/ProductLED";


export type CartAPI = {
    _id: string,
    room_id: string,
    product_id: number,
    product_type: ProductApiType,
    amount: number,
    width: number,
    height: number,
    depth: number,
    blind_width: number,
    middle_section: number,
    corner: MaybeEmpty<cornerTypes>,
    hinge: hingeTypes,
    options: ProductOptionsType[],
    finish_sides?: FinishSidesTypes[],
    glass?: GlassAPIType,
    led?: CartLEDAPI,
    sink?: SinkAPIType
    custom?: CartCustomTypeAPI,
    note?: string,
}

export type SinkAPIType = {
    farm_height?: number
}

export type GlassAPIType = {
    door?: string[],
    shelf?: GlassAndMirrorTypes,
}

export type CartLEDAPI = {
    border: BorderType[],
    alignment: MaybeEmpty<ledAlignmentType>,
    indent: number
}

export interface CartAPIResponse extends CartAPI {
    cart: CartAPI[],
    room_id: string
}

export interface CartOrder {
    product_type: ProductApiType,
    amount: number,
    width: number,
    height: number,
    depth: number,
    blind_width: number,
    middle_section: number,
    corner: MaybeEmpty<cornerTypes>,
    hinge: hingeTypes,
    options: string[],
    glass?: GlassAPIType,
    led?: CartLEDAPI,
    note?: string,
}

// is standard or customized product (size led, options)
export interface CartItemFrontType extends CartAPI {
    subcategory: string,
    isStandard: IsStandardOptionsType
    price: number
    image_active_number: productTypings,
    exact_image: string
}

export type CartCustomTypeAPI = {
    material?: MaybeEmpty<CustomPartMaterialsArraySizeLimitsType>,
    groove?: GrooveAPIType,
    drawer_accessories?: DrawerAccessoriesType,
    panel_accessories?: PanelAccessoriesTypeAPI,
    jewelery_inserts?: JeweleryInsertsType[],
    accessories?: CustomAccessoriesType,
    standard_doors?: StandardDoorAPIType[],
    standard_panels?: PanelsFormAPIType,
    rta_closet?: RTAClosetAPIType[],
    mechanism?: string,
    extra_rollouts?: number,
    shelves?: CartCustomShelvesAPI,
    painted_molding?: number,
    open_cabinet_sides?: number
}

export type CartCustomShelvesAPI = {
    qty: number,
    index: number,
    color: MaybeEmpty<GlassNamesTypes>
}

export type PanelAccessoriesTypeAPI = {
    hinges_or_holes?: HingesOrHolesTypeAPI,
    cutout?: PanelCutoutAPI,
    double_panel?: number
}
export type HingesOrHolesTypeAPI = {
    type: HingesOrHolesTypesType
    top: number
    bottom: number
}

export type PanelCutoutAPI = {
    width: number,
    height: number
}

export type PanelsFormAPIType = {
    standard_panel: PanelsFormPartAPIType[],
    shape_panel: PanelsFormPartAPIType[],
    wtk: PanelsFormPartAPIType[],
    crown_molding: number
}

export type PanelsFormPartAPIType = { qty: number, name: string }

export type CustomAccessoriesType = {
    led?: LEDAccessoriesType,
    door?: DoorAccessoryAPIType[],
    closet?: ClosetAccessoriesTypes
}

export type LEDAccessoriesType = {
    alum_profiles: AlProfileType[],
    gola_profiles: golaProfileType[],
    transformer_100_W: number,
    transformer_dimmable_96_W: number,
    remote_control: number,
    door_sensor_single: number,
    door_sensor_double: number,
}

export type StandardDoorAPIType = {
    width: number,
    height: number,
    qty: number
}

export type IsStandardOptionsType = {
    dimensions: IsStandardDimentionsType,
    blind: boolean,
    middle: boolean,
    led: boolean,
    options: boolean,
    farm_sink: boolean,
    finish_sides: boolean
}

export type IsStandardDimentionsType = {
    width: boolean,
    height: boolean,
    depth: boolean
}
export type changeAmountType = 'plus' | 'minus';