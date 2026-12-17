import React, {FC, useEffect} from 'react';
import {Form, useFormikContext} from 'formik';
import {CustomPartType, materialsCustomPart, MaybeNull} from "../../helpers/productTypes";
import {CustomPartFormType} from "./CustomPart";
import s from "../Product/product.module.sass";
import {ProductInputCustom, ProductRadioInput, TextInput} from "../../common/Form";
import CustomPartSubmit from "./CustomPartSubmit";
import CustomPartMaterialsArray from "./CustomPartMaterialsArray";
import {getCustomPartMaterialsArraySizeLimits, isLedBlock} from "../../helpers/helpers";
import CustomPartShelvesBlock from "./CustomPartShelvesBlock";
import ProductLED from "../Product/ProductLED";
import {RoomMaterialsFormType} from "../../helpers/roomTypes";
import {getEnumValues} from "../../helpers/EnumsFunctions";
import {OpenCabinetSidesEnum} from "../../helpers/Enums";

type CustomPartOpenCabinetType = {
    product: CustomPartType,
    filtered_materials_array: MaybeNull<materialsCustomPart[]>,
    materials: RoomMaterialsFormType
}

const CustomPartOpenCabinet: FC<CustomPartOpenCabinetType> = ({product, filtered_materials_array, materials}) => {
    const {values, setFieldValue} = useFormikContext<CustomPartFormType>();
    const {
        material,
        depth,
        open_cabinet_sides,
        price
    } = values;
    const {materials_array, id} = product;
    const sizeLimit = getCustomPartMaterialsArraySizeLimits(id, material, materials);
    useEffect(() => {
        const new_depth = materials_array && materials_array.find(el => el.name === material)?.depth;
        if (new_depth && depth !== new_depth) setFieldValue('depth', new_depth);
    }, [material, values])

    const showLedBlock = isLedBlock(id);

    const arr = getEnumValues(OpenCabinetSidesEnum).map(el => ({name: el}))
    return (
        <Form>
            <div className={s.block}>
                <h3>Width</h3>
                <div className={s.options}>
                    <ProductInputCustom name="width_string" size_limit={sizeLimit?.width}/>
                </div>
            </div>
            <div className={s.block}>
                <h3>Height</h3>
                <div className={s.options}>
                    <ProductInputCustom name="height_string" size_limit={sizeLimit?.height}/>
                </div>
            </div>
            <div className={s.block}>
                <h3>Depth</h3>
                <div className={s.options}>
                    <ProductInputCustom name="depth_string" size_limit={sizeLimit?.depth}/>
                </div>
            </div>
            <CustomPartShelvesBlock />

            <div className={s.block}>
                <h3>Exposed/Concealed sides</h3>
                <div className={s.options}>
                    {arr.map((m, index) => <ProductRadioInput key={index}
                                                                                   name="open_cabinet_sides"
                                                                                   value={m.name}/>)}
                </div>
            </div>

            {showLedBlock ? <ProductLED id={id} /> : null}
            <CustomPartMaterialsArray filtered_materials_array={filtered_materials_array} />
            <div className={s.block}>
                <TextInput type={"text"} label={'Note'} name="note"/>
            </div>
            <div className={s.total}>
                <span>Total: </span>
                <span>{price}$</span>
            </div>
            <CustomPartSubmit/>
        </Form>
    );
};

export default CustomPartOpenCabinet;