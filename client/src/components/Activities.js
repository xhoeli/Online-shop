import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { Typography } from "@mui/material";
import { getDatefromDateTimeString } from '../utils';

/*
  Activities will return a table with all the activities/orders that relate to the user.
  They include:
    - orders where the current user has rented items for personal use
    - orders where the current user has bought certain items
    - orders that other users have rented the current user's items
    - orders where other users have bought the current user's items
*/
const lightRedColour = 'rgba(207, 0, 15, 0.5)';
const lightGreenColour = 'rgba(22, 160, 133, 0.5)';
export default function Activities({ data }) {
  return (
    <React.Fragment>
      <Typography component="h2" variant="h6" color="primary" gutterBottom><b>Activity</b></Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell><b>Status</b></TableCell>
            <TableCell><b>Title</b></TableCell>
            <TableCell align="center"><b>Order Date</b></TableCell>
            <TableCell align="right"><b>Total Amount</b></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((order, index) => (
            <TableRow key={index} style={{ backgroundColor: order.status === "spent" ? lightRedColour : lightGreenColour }}>
              <TableCell>{order.type}</TableCell>
              <TableCell>{order.title}</TableCell>
              <TableCell align="center">{getDatefromDateTimeString(order.orderDate)}</TableCell>
              <TableCell align="right">{(order.status === "spent" ? "-" : "+") + order.amount + "£"}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </React.Fragment>
  );
}
