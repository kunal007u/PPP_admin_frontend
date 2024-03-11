import { Typography, Pagination, Select, FormControl, MenuItem } from '@mui/material';
import React from 'react';
import { PAGE_OPTIONS } from '../constants/pagination';

interface ITableFooterProps {
    page?: number;
    rowsPerPage?: number;
    totalCount?: number;
    onPageChange?: (page: number) => void;
    onRowsPerPageChange: (rowsPerPage: number) => void;
}

const TableFooter: React.FC<ITableFooterProps> = ({
    page,
    rowsPerPage,
    totalCount,
    onPageChange,
    onRowsPerPageChange,
}) => {

    const start = (page - 1) * rowsPerPage + 1;
    let end = (page - 1) * rowsPerPage + rowsPerPage;
    end = end > totalCount ? totalCount : end;

    return (
        <div className="TableFooter">
            <div className="rowsPerPage">
                <Typography variant="caption" className="label">
                    Rows per page:
                </Typography>
                <FormControl className="border-less-control pagination">
                    <Select className='select' value={rowsPerPage} onChange={(event) => onRowsPerPageChange(+event?.target?.value)}>
                        {PAGE_OPTIONS?.map((option) => (
                            <MenuItem value={option} key={option}>
                                {option}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Typography variant="caption" className="label">
                    {`${totalCount > 0 ? `${start}-${end} out of ${totalCount}` : ''}`}
                </Typography>
            </div>
            <Pagination
                page={page}
                count={Math.ceil(totalCount / rowsPerPage)}
                onChange={(event, page) => onPageChange(page)}
                size="small"
            />
        </div>
    );
};

export default TableFooter;
