import React, { useState, useEffect } from "react";
import Axios from 'axios';
import { Stack, Box, Typography, Grid, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getBoughtItemsFromResponse, getDatefromDateTimeString, getRentedItemsFromResponse } from "../utils";
import { USER_RENT_ORDERS_ENDPOINT, BUY_ORDERS_ENDPOINT, ERROR_MESSAGES, IMAGES_ENDPOINT } from "../constants";

function PastOrdersPage({ userId }) {
  const [myRentItemsList, setMyRentItemsList] = useState([]);
  const [myBuyItemsList, setMyBuyItemsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // get user's rent orders
        const rentResponse = await Axios.get(`${USER_RENT_ORDERS_ENDPOINT}/${userId}`);
        const rentShopItems = getRentedItemsFromResponse(rentResponse);
        setMyRentItemsList(rentShopItems);

        // get user's buy orders
        const buyResponse = await Axios.get(`${BUY_ORDERS_ENDPOINT}/${userId}`);
        const boughtShopItems = getBoughtItemsFromResponse(buyResponse);
        setMyBuyItemsList(boughtShopItems);
        setLoading(false);
      } catch (error) {
        alert(ERROR_MESSAGES.SERVER_ERROR);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userId]);

  // itemsList is an array of objects
  const renderOrderItems = (itemsList) => (
    <Grid container spacing={2}>
      {itemsList.map((item) => (
        <Grid item xs={12} key={item.objectId}>
          <Stack direction="row" alignItems="flex-end" spacing={4}>
            <Typography variant="h6">{item.title}</Typography>
            <Typography variant="subtitle1" color="text.secondary">Order Date: {getDatefromDateTimeString(item.orderDate)}</Typography>
          </Stack>
          <Box sx={{ display: "flex", border: 1, borderRadius: 1, borderColor: "grey.300", p: 2 }}>
            <img src={`${IMAGES_ENDPOINT}/${item.image}`} alt={item.title} style={{ width: 300, height: 300, marginRight: 20 }} />
            <Stack>
              <Typography variant="h6"><span style={{ fontWeight: 'bold' }}>Description: </span>{item.shortDesc}</Typography>
              <Typography variant="h6"><span style={{ fontWeight: 'bold' }}>Price: </span>{item.getTotalAmount()}£</Typography>
              {item.startDate && item.endDate && (
                <Typography variant="h6"><span style={{ fontWeight: 'bold' }}>Rent Period: </span>{getDatefromDateTimeString(item.startDate)} - {getDatefromDateTimeString(item.endDate)}</Typography>
              )}
            </Stack>
          </Box>
        </Grid>
      ))}
    </Grid>
  );

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
      <h1>My Orders</h1>
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Accordion style={{ width: "100%" }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h5" fontWeight="bold">Rent Orders</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {renderOrderItems(myRentItemsList)}
            </AccordionDetails>
          </Accordion>
        </Grid>
        <Grid item xs={12}>
          <Accordion style={{ width: "100%" }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h5" fontWeight="bold">Buy Orders</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {renderOrderItems(myBuyItemsList)}
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </div>
  );
}

export default PastOrdersPage;
