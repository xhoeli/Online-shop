export const URL_PARAM_USERNAME = "username"
export const URL_PARAM_CART = "cart"

export const ERROR_MESSAGES = {
    SERVER_ERROR: 'Internal server error',
  };


// Endpoints to access the backend api
const SERVICE_ENDPOINT = "http://localhost:3004"

export const SIGNUP_ENDPOINT = `${SERVICE_ENDPOINT}/signup`
export const LOGIN_ENDPOINT = `${SERVICE_ENDPOINT}/login`
export const UPLOAD_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/uploadItem`
export const USER_RENT_ORDERS_ENDPOINT = `${SERVICE_ENDPOINT}/getUserRentOrders`
export const BUY_ORDERS_ENDPOINT = `${SERVICE_ENDPOINT}/getBuyOrders`
export const IMAGES_ENDPOINT = `${SERVICE_ENDPOINT}/images`
export const MY_ITEMS_ENDPOINT = `${SERVICE_ENDPOINT}/getMyItems`
export const DELETE_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/deleteItem`
export const GET_ALL_ITEMS_ENDPOINT = `${SERVICE_ENDPOINT}/getItems`
export const GET_ALL_RENT_ORDERS_ENDPOINT = `${SERVICE_ENDPOINT}/getAllRentOrders` 
export const BUY_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/buyItem` 
export const UPDATE_STATUS_ENDPOINT = `${SERVICE_ENDPOINT}/updateStatus` 
export const RENT_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/rentItem` 
export const GET_USER_SOLD_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/getSoldOrders`
export const GET_USERS_RENT_ITEM_ENDPOINT = `${SERVICE_ENDPOINT}/getUsersRentedOrders` 
export const GET_BALANCE_ENDPOINT = `${SERVICE_ENDPOINT}/getBalance`
