import React, { useState, useEffect } from "react";
import Axios from "axios";
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import ImageListItemBar from '@mui/material/ImageListItemBar';
import Stack from '@mui/material/Stack';
import Fab from '@mui/material/Fab';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import Popover from '@mui/material/Popover';
import BuyRentItem from "./BuyRentItem";
import { useNavigate, useLocation } from "react-router-dom";
import { URL_PARAM_CART, GET_ALL_ITEMS_ENDPOINT, IMAGES_ENDPOINT } from "../constants";
import { getShopItemsFromResponse } from "../utils";

function MainPage({ userId }) {
  const [itemsList, setItemsList] = useState([]);
  const [buyItemID, setBuyItemId] = useState(null);
  const [popperAnchorEl, setPopperAnchorEl] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const queryParameters = new URLSearchParams(location.search);
  const isPopperOpen = queryParameters.get(URL_PARAM_CART);
  const [query, setQuery] = useState("");

  // Fetching items from the server
  useEffect(() => {
    Axios.get(GET_ALL_ITEMS_ENDPOINT)
      .then((response) => {
        // Map over the response data and create ShopItem instances
        const shopItems = getShopItemsFromResponse(response);
        setItemsList(shopItems);
      })
      .catch(err => console.error('Error fetching items:', err));
  }, [buyItemID]);

  // Handler for adding items to cart
  const handleAddToCart = (objectId, event) => {
    navigate(`/homepage?username=${userId}&${URL_PARAM_CART}=true`);
    setBuyItemId(objectId);
    setPopperAnchorEl(event.currentTarget);
  }

  return (
    <div>
      <h1>Main</h1>
      <input placeholder="Search Item" onChange={event => setQuery(event.target.value)} />
      <ImageList cols={6}>
        {itemsList.filter(item => item.status !== "sold")
          .filter(item => query === "" || item.title.toLowerCase().includes(query.toLowerCase()))
          .map(item => (
            <ImageListItem key={item.image} sx={{ width: 400 }}>
              <Fab size="small" sx={{ left: 355, top: 40 }} color="success" onClick={(e) => handleAddToCart(item.objectId, e)}>
                <AddShoppingCartIcon />
              </Fab>
              {isPopperOpen === "true" && (
                <Popover disablePortal={false} open={item.objectId === buyItemID} anchorEl={popperAnchorEl}>
                  <BuyRentItem item={item} />
                </Popover>
              )}
              <img
                srcSet={`${IMAGES_ENDPOINT}/${item.image}`}
                src={`${IMAGES_ENDPOINT}/${item.image}`}
                alt={item.title}
                loading="lazy"
              />
              <ImageListItemBar
                title={item.title}
                subtitle={
                  <Stack direction="column" spacing={1}>
                    <div>Buy for: {item.sellingPrice} £ </div>
                    <div>Rent per day: {item.rentingPricePerDay} £</div>
                    <div>Description: {item.shortDesc} </div>
                  </Stack>
                }
              />
            </ImageListItem>
          ))}
      </ImageList>
    </div>
  );
}

export default MainPage;
