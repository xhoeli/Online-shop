import React, { useState, useEffect } from "react";
import Axios from 'axios';
import Paper from '@mui/material/Paper';
import Balance from "./Balance";
import Container from '@mui/material/Container';
import BarChart from "./BarChart";
import { Grid } from "@mui/material";
import Activities from "./Activities";
import { USER_RENT_ORDERS_ENDPOINT, BUY_ORDERS_ENDPOINT, GET_USER_SOLD_ITEM_ENDPOINT, GET_USERS_RENT_ITEM_ENDPOINT, ERROR_MESSAGES } from "../constants";
import { getBoughtItemsFromResponse, getRentedItemsFromResponse } from "../utils";

function BudgetPage({ userId }) {
  const currentYear = new Date().getFullYear();

  const [data, setData] = useState([]);

  const [myRentItemsList, setMyRentItemsList] = useState([]);
  const [myBuyItemsList, setMyBuyItemsList] = useState([]);
  const [mySoldItemsList, setMySoldItemsList] = useState([]);
  const [myRentedItemsList, setMyRentedItemsList] = useState([]);
  const getDataForDisplayYear = (orders) => {
    return orders.filter(item => { return new Date(item.orderDate).getFullYear() === currentYear });
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const [rentResponse, buyResponse, rentedResponse, soldResponse] = await Promise.all([
          Axios.get(`${USER_RENT_ORDERS_ENDPOINT}/${userId}`),
          Axios.get(`${BUY_ORDERS_ENDPOINT}/${userId}`),
          Axios.get(`${GET_USERS_RENT_ITEM_ENDPOINT}/${userId}`),
          Axios.get(`${GET_USER_SOLD_ITEM_ENDPOINT}/${userId}`)
        ]);
        
        const rentShopItems = getRentedItemsFromResponse(rentResponse);
        const boughtShopItems = getBoughtItemsFromResponse(buyResponse);
        const rentedShopItems = getRentedItemsFromResponse(rentedResponse);
        const soldShopItems = getBoughtItemsFromResponse(soldResponse);
        
        // only get this year orders
        setMyRentItemsList(getDataForDisplayYear(rentShopItems));
        setMyBuyItemsList(getDataForDisplayYear(boughtShopItems));
        setMyRentedItemsList(getDataForDisplayYear(rentedShopItems));
        setMySoldItemsList(getDataForDisplayYear(soldShopItems));
      } catch (error) {
        console.error("Error fetching orders:", error);
        
      }
    };

    fetchOrders();
  }, [userId]);

  useEffect(() => {
    const formatOrders = (orders, status, orderType) => {
      return orders.map((item, index) => ({
        id: index + 1,
        orderDate: item.orderDate,
        status,
        amount: item.getTotalAmount(),
        title: item.title,
        type: orderType
      }));
    };

    const formattedBuyItemsList = formatOrders(myBuyItemsList, "spent", "Buy Order");
    const formattedRentItemsList = formatOrders(myRentItemsList, "spent", "Rent Order");
    const formattedRentedItemsList = formatOrders(myRentedItemsList, "earned", "Rent Order");
    const formattedSoldItemsList = formatOrders(mySoldItemsList, "earned", "Buy Order");

    const formattedData = [...formattedBuyItemsList, ...formattedRentedItemsList, ...formattedRentItemsList, ...formattedSoldItemsList];
    setData(formattedData);
  }, [myRentItemsList, myBuyItemsList, myRentedItemsList, mySoldItemsList]);

  return (
    <div>
      <h1>Budget</h1>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8} lg={9}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 500 }}>
              <BarChart data={data} />
            </Paper>
          </Grid>
          <Grid item xs={12} md={4} lg={3}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', height: 100 }}>
              <Balance />
            </Paper>
          </Grid>
          <Grid item xs={12}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
              <Activities
                data={data}
              />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}

export default BudgetPage;
