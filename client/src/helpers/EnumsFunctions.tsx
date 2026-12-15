import {MaybeEmpty, MaybeNull} from "./productTypes";
import {CustomPartShelves, CustomPartShelvesEnumType} from "./Enums";


export const getEnumNameByIndex = <
    T extends Record<number, string>
>(
    enumObject: T,
    index: number
): MaybeNull<T[Extract<keyof T, number>]> => {
    if (index in enumObject) {
        return enumObject[index as Extract<keyof T, number>];
    }
    return null;
};

export const getEnumKeyByValue = <
    T extends Record<number, string>
>(
    enumObject: T,
    value: T[keyof T]
): MaybeNull<Extract<keyof T, number>> => {
    const key = Object.keys(enumObject).find(
        key => enumObject[Number(key)] === value
    );

    return key !== undefined
        ? Number(key) as Extract<keyof T, number>
        : null;
};


export const getEnumValues = <T extends object>(enumObject: T): T[keyof T][] => {
    return Object.values(enumObject) as T[keyof T][];
};


export const getCustomPartShelvesNameByIndex = (index: number): MaybeEmpty<CustomPartShelvesEnumType> => {
    if (index in CustomPartShelves) return CustomPartShelves[index as keyof typeof CustomPartShelves];
    return '';
}

// export const getRodsNameByIndex = (index: number) =>
//     getEnumNameByIndex(HangingRodEnum, index);