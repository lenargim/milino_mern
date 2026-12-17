import React, {FC} from "react";
import CartItemCustom from "./CartItemCustom";
import {View, Text} from "@react-pdf/renderer";
import CartItemProduct from "./CartItemProduct";
import {CartItemFrontType} from "../../helpers/cartTypes";
import Dimensions from "./Dimensions";
import {getCustomPartMaterialsArraySizeLimits, getSizeWarnings, isCustomPart} from "../../helpers/helpers";
import {
    CustomPartType,
    materialsLimitsType,
    MaybeUndefined,
    ProductType
} from "../../helpers/productTypes";
import {RoomMaterialsFormType} from "../../helpers/roomTypes";
import {s} from './PDFOrder'
import {getSizeLimitsFromData} from "../../helpers/calculatePrice";
import {ProductDimensionLimits} from "../../api/sizes";

const CartItemOptions: FC<{
    item: CartItemFrontType,
    productAPI: ProductType | CustomPartType,
    materials: RoomMaterialsFormType
}> = ({item, productAPI, materials}) => {
    const {custom, product_id} = item;

    if (isCustomPart(productAPI)) {
        const sizeLimit = getCustomPartMaterialsArraySizeLimits(product_id, custom?.material || '', materials);

        return <View>
            <Dimensions item={item}/>
            <CartItemCustom product={item}/>
            <Warning item={item} sizeLimit={sizeLimit}/>
        </View>
    } else {
        const sizeLimit = getSizeLimitsFromData(product_id, productAPI.isAngle);
        return <View>
            <Dimensions item={item}/>
            <CartItemProduct product={item}/>
            <Warning item={item} sizeLimit={sizeLimit}/>
        </View>
    }
}

export default CartItemOptions

const Warning: FC<{
    item: CartItemFrontType,
    sizeLimit: MaybeUndefined<ProductDimensionLimits | materialsLimitsType>
}> = ({item, sizeLimit}) => {
    const warnings = getSizeWarnings(item, sizeLimit);
    console.log(warnings);
    if (!warnings) return null;
    return (
        <View style={s.warning}>
            {Object.values(warnings).map((val, index) => {
                return <View style={s.itemOptionCustom} key={index}>
                    <Text>{val}</Text>
                </View>
            })}
        </View>
    )
}