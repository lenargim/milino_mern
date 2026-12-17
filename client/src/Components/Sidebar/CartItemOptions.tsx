import React, {FC} from 'react';
import CartItemProduct from "./CartItemProduct";
import CartItemCustom from "./CartItemCustom";
import {CartItemFrontType} from "../../helpers/cartTypes";
import Dimensions from "../../common/Dimensions";
import {getSizeLimitsFromData} from "../../helpers/calculatePrice";
import {getCustomPartMaterialsArraySizeLimits, getSizeWarnings, isCustomPart} from "../../helpers/helpers";
import {
    CustomPartType,
    materialsLimitsType,
    MaybeUndefined,
    ProductType
} from "../../helpers/productTypes";
import s from './sidebar.module.sass'
import {RoomMaterialsFormType} from "../../helpers/roomTypes";
import {ProductDimensionLimits} from "../../api/sizes";

const CartItemOptions: FC<{
    item: CartItemFrontType,
    productAPI: ProductType | CustomPartType,
    materials: RoomMaterialsFormType
}> = ({
          item,
          productAPI,
          materials
      }) => {
    const {product_id, custom} = item;

    if (isCustomPart(productAPI)) {

        const sizeLimit = getCustomPartMaterialsArraySizeLimits(product_id, custom?.material || '', materials);
        return (
            <>
                <Dimensions item={item}/>
                <CartItemCustom product={item}/>
                <Warning item={item} sizeLimit={sizeLimit}/>
            </>
        )
    }

    const sizeLimit = getSizeLimitsFromData(product_id, productAPI.isAngle);

    return (
        <div>
            <Dimensions item={item}/>
            <CartItemProduct product={item}/>
            <Warning item={item} sizeLimit={sizeLimit}/>
        </div>
    )
};

export default CartItemOptions;

const Warning: FC<{
    item: CartItemFrontType,
    sizeLimit: MaybeUndefined<ProductDimensionLimits | materialsLimitsType>
}> = ({item, sizeLimit}) => {
    const warnings = getSizeWarnings(item, sizeLimit);
    if (!warnings) return null;
    return (
        <div className={s.warning}>
            {Object.values(warnings).map((val, index) => {
                return <span className={s.itemOptionCustom} key={index}>{val}</span>
            })}
        </div>
    )
}
