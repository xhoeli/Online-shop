import React, { useState, useEffect } from "react";
import Axios from 'axios';
import { Button, Typography, Fab, Stack } from "@mui/material";
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import AddIcon from '@mui/icons-material/Add';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { useNavigate } from "react-router-dom";
import { MY_ITEMS_ENDPOINT, IMAGES_ENDPOINT, DELETE_ITEM_ENDPOINT, ERROR_MESSAGES } from "../constants";
import { getShopItemsFromResponse } from "../utils";

function MyShopPage({ userId }) {
  const navigate = useNavigate();
  const [myItemsList, setMyItemsList] = useState([]);
  const fetchItems = async () => {
    try {
      const response = await Axios.get(`${MY_ITEMS_ENDPOINT}/${userId}`);
      const myShopItems = getShopItemsFromResponse(response);
      setMyItemsList(myShopItems);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };
  useEffect(() => {
    fetchItems();
  });

  const handleAdd = () => {
    navigate(`/addItem?username=${userId}`);
  };

  const renderStatusBadge = (status) => {
    let color = "";
    switch (status) {
      case "available":
        color = "success";
        break;
      case "rented":
        color = "warning";
        break;
      case "sold":
        color = "error";
        break;
      default:
        color = "default";
    }
    return (
      <Fab color={color} variant="extended" size="small" sx={{ width: 100, left: 5, top: 75 }}>
        <Typography>{status}</Typography>
      </Fab>
    );
  };

  function deleteItem(objectId) {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete?
      \nYou will still need to full fill any order already placed on your item even after deletion.`
    );
    if (confirmDelete) {
      Axios.delete(`${DELETE_ITEM_ENDPOINT}`, { data: { objectId } })
        .then(res => {
          if (res.data.Status === "Success") {
            alert("Item Deleted");
            // Refresh the item list after successful deletion
            fetchItems();
          } else {
            alert("Error deleting the item");
          }
        })
        
    }
  }

  const renderItems = () => (
    myItemsList.map((item) => (
      <ImageListItem key={item.img} sx={{ width: 400 }}>
        {renderStatusBadge(item.status)}
        <Fab size="small" sx={{ left: 355, top: 40 }} color="error" onClick={() => deleteItem(item.objectId)}>
          <RemoveCircleOutlineIcon />
        </Fab>
        <img
          srcSet={`${IMAGES_ENDPOINT}/${item.image}`}
          src={`${IMAGES_ENDPOINT}/${item.image}`}
          alt={item.title}
          loading="lazy"
          sx={{ width: 300, borderWidth: 8, borderColor: "red", borderRadius: 40 }}
        />
        <ImageListItemBar
          title={item.title}
          subtitle={(
            <Stack direction="column" spacing={1}>
              <div>Buy for: {item.sellingPrice} £ </div>
              <div>Rent per day: {item.rentingPricePerDay} £</div>
            </Stack>
          )}
        />
      </ImageListItem>
    ))
  );

  return (
    <div>
      <h1>My Items</h1>
      <Button aria-label="add" variant="outlined" startIcon={<AddIcon />} onClick={handleAdd}>
        Add New Item
      </Button>
      <ImageList>
        {renderItems()}
      </ImageList>
    </div>
  );
}

export default MyShopPage;
