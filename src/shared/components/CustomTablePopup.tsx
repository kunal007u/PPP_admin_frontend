import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import React from 'react'
import { IColumn } from '../../models/base-type';

const CustomTablePopup = (props) => {
    const {onClose, popColumns, popData, mousePosition } = props;

    return (
        <div
            style={{
                position: "fixed",
                left: (mousePosition.x - 230) + 'px',
                top: (mousePosition.y + 25) + 'px',
                backgroundColor: "white",
                boxShadow: "0px 0px 5px 0px rgba(0,0,0,0.5)",
                padding: "10px",
                zIndex: 99999,
            }}
            onMouseLeave={onClose}
        >
            {popColumns && (
                <Table style={{ border: "1px solid black " }} >
                    <TableHead className="table-head-popup">
                        <TableRow className="table-head-row">
                            {popColumns?.map(({ data, name }: IColumn) => (
                                <TableCell
                                    key={data}
                                    className="table-head-col-popup text-center"
                                >
                                    {name}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow className="table-row">
                            {popColumns.map((column) => (
                                <TableCell
                                    className="table-col text-center"
                                    key={column.data}
                                >
                                    {popData[column?.data]}
                                </TableCell>)
                            )}
                        </TableRow>
                    </TableBody>
                </Table>
            )}
        </div>
    )
}

export default CustomTablePopup
