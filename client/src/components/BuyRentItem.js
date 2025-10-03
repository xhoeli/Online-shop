import React, { useState, useEffect } from "react";
import { Typography, Box, Button, Stack } from "@mui/material";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Axios from 'axios';
import { useLocation } from "react-router-dom";
import CloseIcon from '@mui/icons-material/Close';
import { getDateString, mergeSortByStartDate, isDateInOrders } from "../utils";
import { URL_PARAM_CART, GET_ALL_RENT_ORDERS_ENDPOINT, RENT_ITEM_ENDPOINT, UPDATE_STATUS_ENDPOINT, BUY_ITEM_ENDPOINT, ERROR_MESSAGES } from "../constants"
import { OrderDates } from "../types/OrderDates";

function BuyRentItem({ item }) {
  const location = useLocation();
  const queryParameters = new URLSearchParams(location.search);
  const userId = queryParameters.get("username");
  const [startRentDay, setStartRentDay] = useState(null);
  const [endRentDay, setEndRentDay] = useState(null);
  const [allRentOrders, setAllRentOrders] = useState([]);

  /**
   * Create a hash map for the rent orders for easier access
   * The key of the hash map is the object's id and the value is an object of the form:
   * {
   *  lastOrderId: number (represents the id of the last rent order registered for this object);
   *  orders: OrderDates[] (sorted list of orderDates objects, the list is ascending order cosidering the order's startDate);
   * }
   */
  const rentOrdersHashMap = new Map();

  useEffect(() => {
    // Fetch all the rent orders
    Axios.get(GET_ALL_RENT_ORDERS_ENDPOINT).then((response) => {
      setAllRentOrders(response.data);
    }).catch(error => console.error("Error fetching rent orders:", error));
  }, [startRentDay]);

  /**
   * Sorts the rent orders for each item
   */
  function sortRentedOrdersHashMap() {
    for (let key of rentOrdersHashMap.keys()) {
      let object = rentOrdersHashMap.get(key);
      object.orders = mergeSortByStartDate(object.orders);

      rentOrdersHashMap[key] = object;
    }
  }

  /**
   * Updates the rent orders hashmap in case another user has made a purchase
   * @param {string} objectId 
   */
  function updateRentOrdersMap(objectId) {
    let newOrderPlaced = false;

    allRentOrders.forEach((order) => {
      const orderDates = new OrderDates(new Date(order.startDate), new Date(order.endDate))

      // If the item did not exist before in the map we create a new entry
      if (rentOrdersHashMap.has(order.objectId) === false) {
        rentOrdersHashMap.set(order.objectId,
          {
            lastOrderId: order.idrenting_orders,
            orders: [orderDates]
          }
        );
      } else {
        const itemObject = rentOrdersHashMap.get(order.objectId);
        // We only add to the map if last order id is less then the orders id
        // this shows us that from the last time that we populated the map a new order was placed
        if (itemObject.lastOrderId <= order.idrenting_orders) {
          const newOrders = itemObject.orders;
          newOrders.push(orderDates);
          rentOrdersHashMap.set(order.objectId, {
            lastOrderId: order.idrenting_orders,
            orders: newOrders
          });
          newOrderPlaced = true;
        }
      }
    })

    // we sort the hash map only if new orders were placed
    if (newOrderPlaced) {
      sortRentedOrdersHashMap();
    }
  }

  /**
   * The function returns if there is a previous rent order for the object in that specific day we pass to it
   * The function is used to disable dates from the calendar so the user cannot book them
   * @param {Date} date 
   * @param {string} objectId 
   * @returns bool
   */
  const isAlreadyRented = (date, objectId) => {
    // The function returns true/unavailable if the date is before todays date
    if (date < new Date()) {
      return true;
    }

    updateRentOrdersMap(objectId);

    const item = rentOrdersHashMap.get(objectId);

    if (item) {
      const orders = item.orders;
      return isDateInOrders(orders, date);
    } else {
      // we return that the date is available if no orders were placed for this item
      return false;
    };
  };

  function handleClose() {
    queryParameters.set(URL_PARAM_CART, "false")
    window.location.search = queryParameters.toString()
  }

  /**
   * Does not allow you to book and order if there is an already existing order overlapping with yours
   * @param {Date} newStartDate 
   * @param {Date} newEndDate 
   * @param {OrderDates[]} orders 
   * @returns {bool}
   */
  function hasOverlappingOrders(newStartDate, newEndDate, orders) {
    for (const order of orders) {
      if (newStartDate <= order.startDate && order.startDate <= newEndDate) {
        alert("You cannot rent these dates as there is another rent order starting:" + getDateString(order.startDate));
        return false;
      }
      if (newStartDate <= order.endDate && order.endDate <= newEndDate) {
        alert("You cannot rent these dates as there is another rent order from " + getDateString(order.startDate) + " to " + getDateString(order.endDate));
        return false;
      }
    }
    return true;
  }

  /**
   * Makes all the neccessary dates to ensure that the user selected a valid start date
   * @param {Date} newStartDate 
   * @param {OrderDates[]} orders 
   * @returns 
   */
  function isStartDateValid(newStartDate, orders) {
    if (newStartDate >= endRentDay) {
      alert("The start date should be before the end date of the order");
      return false;
    } else {
      // check for overlaps
      return hasOverlappingOrders(newStartDate, endRentDay, orders);
    }
  }

  /**
   * Set the start date of the order if it is valid
   * @param {Date} newStartDate 
   * @param {string} objectId 
   */
  function handleSetStartDate(newStartDate, objectId) {
    const item = rentOrdersHashMap.get(objectId);
    let orders = [];
    if (item) {
      orders = item.orders;
    }
    if ((endRentDay !== null) && !isStartDateValid(newStartDate, orders)) {
      setStartRentDay(null);
    } else {
      setStartRentDay(newStartDate);
    }
  }

  /**
   * Makes all the neccessary dates to ensure that the user selected a valid end date
   * @param {Date} newEndDate 
   * @param {OrderDates[]} orders 
   * @returns 
   */
  function isEndDateValid(newEndDate, orders) {
    if (newEndDate <= startRentDay) {
      alert("The end date should be after the start date of the order");
      return false;
    } else {
      return hasOverlappingOrders(startRentDay, newEndDate, orders);
    }
  }

  /**
   * Set the end date of the order if it is valid
   * @param {Date} newEndDate 
   * @param {string} objectId 
   */
  function handleSetEndDate(newEndDate, objectId) {
    const item = rentOrdersHashMap.get(objectId);
    let orders = [];
    if (item) {
      orders = item.orders;
    }

    if ((startRentDay !== null) && !isEndDateValid(newEndDate, orders)) {
      setEndRentDay(null);
    } else {
      setEndRentDay(newEndDate);
    }
  }

  /**
   * Notify the user of the earliest date the item would be available if bought
   * @param {string} objectId 
   * @returns 
   */
  function earliestBuyDateNotification(objectId) {
    const currentDate = new Date();
    updateRentOrdersMap(objectId);
    const item = rentOrdersHashMap.get(objectId);

    if (item) {
      const lastOrderDates = item.orders.pop();
      const lastOrderEndDate = lastOrderDates.endDate;
      if (lastOrderEndDate > currentDate) {
        return "Buying this item will only come after the last rent order in this case: " + getDateString(lastOrderEndDate);
      }
    }
    return "This item is available to be bought immediatly";
  }

  /**
   * @param {string} objectId 
   * @param {string} userId 
   */
  function handleBuy(objectId, userId) {
    Axios.post(BUY_ITEM_ENDPOINT, { objectId, userId })
      .then()
      .catch(err => { console.log(err); alert(ERROR_MESSAGES.SERVER_ERROR) });
    const newStatus = "sold";
    Axios.put(UPDATE_STATUS_ENDPOINT, { newStatus, objectId })
      .then()
      .catch(err => { console.log(err); alert(ERROR_MESSAGES.SERVER_ERROR) });
    alert("Order was successful")
    handleClose()
  }

  /** 
   * @param {string} objectId 
   * @param {string} userId 
   */
  function handleRent(objectId, userId) {
    if (startRentDay === null) {
      alert("You need to choose a valid start date for your order");
    } else if (endRentDay === null) {
      alert("You need to choose a valid end date for your order");
    } else {
      const formatedStartRentDay = getDateString(startRentDay);
      const formatedEndRentDay = getDateString(endRentDay);

      Axios.post(RENT_ITEM_ENDPOINT, { objectId, userId, formatedStartRentDay, formatedEndRentDay })
        .then(alert("SENT RENT CORR"))
        .catch(err => { console.log(err); alert("broke when sent rent") });
      const newStatus = "rented";
      Axios.put(UPDATE_STATUS_ENDPOINT, { newStatus, objectId })
        .then(alert("sent status correct"))
        .catch(err => { console.log(err); alert("Broke when sent status") });
      alert("Your rent order was successful");
      handleClose();
      setStartRentDay(null)
      setEndRentDay(null)
    }
  }

  return (
    <Box sx={{ border: 1, p: 3, bgcolor: '#f4f4f4', width: 400, borderRadius: 10, boxShadow: 2 }}>
      <Button color="error" variant="contained" style={{ position: 'absolute', top: 10, right: 15 }} onClick={() => {
        handleClose()
      }}><CloseIcon /></Button>
      <Typography variant="h6" fontWeight="bold" align="center" gutterBottom>{item.title}</Typography>
      <Typography variant="body1" align="center" color="textSecondary">{earliestBuyDateNotification(item.objectId)}</Typography>
      <Box mt={2} display="flex" alignItems="center">
        <Typography variant="body1" mr={1} fontWeight="bold">Buy for:</Typography>
        <Typography variant="body1" mr={2}>{item.sellingPrice}£</Typography>
        <Button variant="contained" color="primary" onClick={() => handleBuy(item.objectId, userId)} size="small">Buy</Button>
      </Box>
      <Box mt={2} display="flex">
        <Typography variant="body1" mr={1} fontWeight="bold">Rent per day: </Typography>
        <Typography variant="body1" mr={2}>{item.rentingPricePerDay}£</Typography>
      </Box>
      <Stack direction={"row"} spacing={2}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Start Date"
            shouldDisableDate={(date) => isAlreadyRented(date, item.objectId)}
            onChange={(newValue) => handleSetStartDate(newValue, item.objectId)}
          />
          <DatePicker
            label="End Date"
            shouldDisableDate={(date) => isAlreadyRented(date, item.objectId)}
            onChange={(newValue) => handleSetEndDate(newValue, item.objectId)}
          />
        </LocalizationProvider>
      </Stack>
      <Box mt={2}>
        <Button variant="contained" color="primary" fullWidth onClick={() => handleRent(item.objectId, userId)}>Rent</Button>
      </Box>
    </Box>
  );
}

export default BuyRentItem;
