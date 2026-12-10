import {MaybeEmpty} from "./productTypes";
import {CustomPartShelves, CustomPartShelvesEnumType, HangingRodEnum} from "./Enums";


export const getEnumNameByIndex = <T extends Record<number, string>>(
    enumObject: T,
    index: number
): MaybeEmpty<T[keyof T]> => {
    if (index in enumObject) {
        return enumObject[index as keyof T];
    }

    return '';
};

export const getEnumValues = <T extends object>(enumObject: T): T[keyof T][] => {
    return Object.values(enumObject) as T[keyof T][];
};


export const getCustomPartShelvesNameByIndex = (index: number): MaybeEmpty<CustomPartShelvesEnumType> => {
    if (index in CustomPartShelves) return CustomPartShelves[index as keyof typeof CustomPartShelves];
    return '';
}

export const getRodsNameByIndex = (index: number) =>
    getEnumNameByIndex(HangingRodEnum, index);