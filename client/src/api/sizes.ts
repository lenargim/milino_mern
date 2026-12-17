import {MaybeUndefined} from "../helpers/productTypes";

type Dimension = [min: number, max: number];

export type ProductDimensionLimits = {
    width?: Dimension;
    height?: Dimension;
    depth?: Dimension;
};

// type ProductLimitGroup = {
//     productIds: number[];
//     limits: ProductDimensionLimits;
// };

export const getProductLimits = (productId: number): MaybeUndefined<ProductDimensionLimits> => {
    switch (productId) {
        case 1:
        case 40:
            return {width: [6, 48], height: [12, 60], depth: [6, 48]};

        case 2:
        case 10:
        case 11:
        case 12:
        case 13:
        case 41:
        case 48:
        case 50:
            return {width: [9, 48], height: [20, 60], depth: [10, 48]};

        case 3:
        case 9:
        case 16:
        case 18:
        case 20:
        case 46:
        case 47:
        case 49:
        case 306:
        case 309:
            return {width: [9, 48], height: [16, 60], depth: [10, 48]};

        case 4:
        case 14:
        case 15:
            return {width: [9, 48], height: [24, 60], depth: [10, 48]};

        case 5:
        case 42:
            return {width: [14, 24], height: [24, 60], depth: [23, 48]};

        case 6:
        case 43:
            return {width: [14, 24], height: [30, 60], depth: [23, 48]};

        case 7:
            return {width: [7, 24], height: [32, 60], depth: [23, 48]};

        case 8:
            return {width: [18, 48], height: [16, 60], depth: [10, 48]};

        case 17:
        case 45:
            return {width: [12, 48], height: [12, 60], depth: [6, 48]};

        case 19:
            return {width: [12, 48], height: [16, 60], depth: [6, 48]};

        case 21:
        case 53:
            return {width: [36, 51], height: [12, 60], depth: [6, 48]};

        case 22:
        case 54:
            return {width: [43, 51], height: [28, 60], depth: [20, 48]};

        case 23:
        case 25:
            return {width: [27, 50], height: [16, 60]};

        case 24:
        case 26:
        case 52:
            return {width: [33, 50], height: [34.5, 60]};

        case 27:
            return {width: [12, 48], height: [20, 60], depth: [10, 48]};

        case 28:
            return {width: [18, 48], height: [30, 60], depth: [6, 48]};

        case 29:
            return {width: [18, 48], height: [20, 60], depth: [10, 48]};

        case 30:
            return {width: [6, 48], height: [10, 30], depth: [10, 48]};

        case 31:
            return {width: [6, 48], height: [6, 30], depth: [10, 48]};

        case 33:
            return {width: [12, 48], height: [10, 60], depth: [6, 48]};

        case 35:
            return {width: [6, 48], height: [10, 60], depth: [6, 48]};

        case 36:
            return {width: [6, 48], height: [12, 60]};

        case 44:
            return {width: [7, 24], height: [33.5, 60], depth: [23, 48]};

        case 51:
            return {width: [27, 50], height: [12, 60]};

        case 55:
            return {width: [15.5, 48], height: [22, 60], depth: [9, 48]};

        case 56:
            return {width: [15.5, 48], height: [28, 60], depth: [9, 48]};

        case 101:
            return {width: [6, 48], height: [8, 84], depth: [6, 48]};

        case 102:
        case 116:
            return {width: [9, 72], height: [19, 48], depth: [11.25, 48]};

        case 103:
            return {width: [9, 60], height: [18, 60], depth: [8.25, 48]};

        case 104:
            return {width: [9, 48], height: [12, 24], depth: [11.25, 48]};

        case 105:
        case 108:
            return {width: [9, 60], height: [9, 30], depth: [8.25, 48]};

        case 106:
        case 107:
        case 301:
        case 307:
        case 319:
            return {width: [6, 48], height: [8, 60], depth: [6, 48]};

        case 109:
        case 110:
        case 113:
            return {width: [20, 48], height: [8, 84]};

        case 111:
            return {width: [20, 51], height: [8, 84]};

        case 112:
            return {height: [8, 84]};

        case 114:
            return {width: [6, 48], height: [8, 84]};

        case 115:
        case 118:
            return {width: [20, 48], height: [8, 84], depth: [6, 48]};

        case 117:
            return {width: [9, 48], height: [18, 60], depth: [8.25, 48]};

        case 119:
            return {width: [6, 36], height: [8, 84]};

        case 201:
        case 212:
        case 215:
            return {width: [6, 48], height: [60, 120], depth: [6, 48]};

        case 202:
        case 203:
        case 204:
            return {width: [6, 48], height: [60, 120], depth: [10, 48]};

        case 205:
        case 217:
        case 220:
            return {width: [36, 51], height: [60, 120], depth: [6, 48]};

        case 206:
        case 218:
        case 219:
            return {width: [43, 51], height: [60, 120], depth: [20, 48]};

        case 207:
        case 208:
        case 216:
            return {width: [24, 48], height: [60, 120], depth: [18, 48]};

        case 209:
            return {width: [6, 48], height: [30, 90], depth: [6, 48]};

        case 210:
            return {width: [6, 48], height: [30, 90], depth: [10, 48]};

        case 211:
            return {width: [12, 24], height: [37.5, 120], depth: [21.75, 48]};

        case 213:
        case 214:
            return {width: [9, 48], height: [60, 120], depth: [10, 48]};

        case 302:
        case 310:
        case 320:
            return {width: [12, 48], height: [8, 60], depth: [6, 48]};

        case 303:
        case 304:
        case 305:
        case 308:
        case 311:
        case 312:
        case 321:
        case 322:
        case 324:
            return {width: [9, 48], height: [12, 60], depth: [10, 48]};

        case 313:
        // ???
        case 327:
            return {width: [6, 48], height: [8, 60], depth: [4, 48]};

        case 323:
            return {width: [9, 48], height: [12, 30], depth: [10, 48]};

        case 325:
        case 326:
            return {width: [9, 48], height: [8, 30], depth: [10, 48]};

        case 400:
        case 410:
        case 602:
            return {width: [6, 48], height: [50, 120], depth: [6, 48]};

        case 401:
        case 402:
            return {width: [6, 48], height: [50, 120], depth: [19, 48]};

        case 403:
        case 414:
        case 605:
            return {width: [9, 48], height: [50, 120], depth: [10, 48]};

        case 404:
        case 603:
        case 604:
            return {width: [19, 48], height: [50, 120], depth: [12, 48]};

        case 405:
        case 406:
            return {width: [30, 51], height: [50, 120], depth: [19, 48]};

        case 407:
            return {width: [30, 51], height: [50, 120], depth: [6, 48]};

        case 408:
        case 409:
        case 600:
        case 601:
            return {width: [9, 48], height: [50, 120], depth: [11, 48]};

        case 411:
        case 412:
            return {width: [12, 48], height: [50, 120], depth: [12, 48]};

        case 413:
            return {width: [18, 48], height: [50, 120], depth: [14.5, 48]};

        case 415:
            return {width: [9, 48], height: [50, 60], depth: [10, 48]};

        case 416:
        case 418:
        case 607:
        case 608:
            return {width: [25, 50], height: [50, 120], depth: [19, 50]};

        case 417:
        case 609:
            return {width: [18, 50], height: [50, 120], depth: [18, 50]};

        case 500:
        case 501:
        case 506:
            return {width: [9, 48], height: [50, 107], depth: [10, 48]};

        case 502:
            return {width: [6, 48], height: [50, 107], depth: [6, 48]};

        case 503:
        case 504:
            return {width: [19, 48], height: [50, 107], depth: [12, 48]};

        case 505:
            return {width: [20, 48], height: [50, 107], depth: [14, 48]};

        case 507:
        case 508:
            return {width: [24, 50], height: [50, 107], depth: [19, 50]};

        case 509:
            return {width: [18, 50], height: [50, 107], depth: [18, 50]};

        case 606:
            return {width: [20, 48], height: [50, 120], depth: [14.5, 48]};

        case 610:
        case 611:
            return {width: [26, 50], height: [50, 120], depth: [19, 50]};

        case 612:
            return {width: [26, 50], height: [50, 120], depth: [6, 50]};

        default:
            return undefined;
    }
}