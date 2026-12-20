import React, {FC} from 'react';
import s from './profile.module.sass'

type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export const Pagination: FC<PaginationProps> = ({
                                                    page,
                                                    totalPages,
                                                    onPageChange
                                                }) => {

    if (totalPages <=1) return null;
    const getPages = (): (number | '...')[] => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (page <= 4) {
            return [1, 2, 3, 4, 5, 6, '...', totalPages];
        }

        if (page >= totalPages - 3) {
            return [
                1, '...',
                totalPages - 5,
                totalPages - 4,
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            ];
        }

        return [
            1, '...',
            page - 2,
            page - 1,
            page,
            page + 1,
            page + 2,
            '...',
            totalPages
        ];
    };

    return (
        <div className={s.navigation}>
            <button
                type="button"
                disabled={page <= 1}
                onClick={() => onPageChange(page - 1)}
            >
                ‹
            </button>

            {getPages().map((item, index) =>
                item === '...' ? (
                    <span key={`dots-${index}`}>...</span>
                ) : (
                    <button
                        key={item}
                        type="button"
                        className={item === page ? s.active : ''}
                        disabled={item === page}
                        onClick={() => onPageChange(item)}
                    >
                        {item}
                    </button>
                )
            )}

            <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => onPageChange(page + 1)}
            >
                ›
            </button>
        </div>
    );
};