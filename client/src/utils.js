import { BinarySearchTree } from "./types/BinaryTree";
import { ShopItem } from "./types/ShopItem";
import { BoughtItem } from "./types/BoughtItem";
import { RentedItem } from "./types/RentedItem";

/**
 * Return the hash of the string provided using sha-256 encryption
 * @param {string} string 
 * @returns {string} hashedString
 */
export function hash(string) {
  const utf8 = new TextEncoder().encode(string);
  return crypto.subtle.digest('SHA-256', utf8).then((hashBuffer) => {
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray
      .map((bytes) => bytes.toString(16).padStart(2, '0'))
      .join('');
    return hashHex;
  });
}

/**
 * Get only the date in the format yyyy-mm-dd
 * @param {string} dateAndTime 
 * @returns {string} date
 */
export function getDatefromDateTimeString(dateAndTime) {
  return dateAndTime.split('T')[0];
}

/**
 * Return the date in the format yyyy-mm-dd 
 * @param {Date} dateAndTime 
 * @returns {string} date
 */
export function getDateString(dateAndTime) {
  if (dateAndTime !== null) {
    return getDatefromDateTimeString(dateAndTime.toISOString());
  }
  return "";
}

/**
 * Given two sorted order arrays the merge function merges them together and returns
 * one sorted orders array based on the startDate
 * Each order array contains a list of orderDates items which have the form:
 * {
 *  startDate: Date;
 *  endDate: Date;
 * }
 * The function can be used also 
 * @param {OrderDates[]} leftArrOrders 
 * @param {OrderDates[]} rightArrOrders 
 * @returns OrderDates[]
 */
function merge(leftArrOrders, rightArrOrders) {
  let mergedArr = [];
  let leftIndex = 0;
  let rightIndex = 0;

  // Compare elements from left and right arrays and merge them into a single sorted array
  while (leftIndex < leftArrOrders.length && rightIndex < rightArrOrders.length) {
    if (leftArrOrders[leftIndex].startDate < rightArrOrders[rightIndex].startDate) {
      mergedArr.push(leftArrOrders[leftIndex]);
      leftIndex++;
    } else {
      mergedArr.push(rightArrOrders[rightIndex]);
      rightIndex++;
    }
  }

  // Add remaining elements from left array
  while (leftIndex < leftArrOrders.length) {
    mergedArr.push(leftArrOrders[leftIndex]);
    leftIndex++;
  }

  // Add remaining elements from right array
  while (rightIndex < rightArrOrders.length) {
    mergedArr.push(rightArrOrders[rightIndex]);
    rightIndex++;
  }

  return mergedArr;
}

/**
 * Sort the orders using merge sort algorithm
 * @param {OrderDates[]} orders 
 * @returns OrderDates[] sorted orders
 */
export function mergeSortByStartDate(orders) {
  // Base case: If the array has fewer than 2 elements, it is already sorted
  if (orders.length <= 1) {
    return orders;
  }

  // Split the array into two halves
  const middleIndex = Math.floor(orders.length / 2);
  const leftHalf = orders.slice(0, middleIndex);
  const rightHalf = orders.slice(middleIndex);

  // Recursively sort the left and right halves
  const sortedLeftHalf = mergeSortByStartDate(leftHalf);
  const sortedRightHalf = mergeSortByStartDate(rightHalf);

  // Merge the sorted halves
  return merge(sortedLeftHalf, sortedRightHalf);
}

/**
 * Return true if the target date is part of any of the orders
 * @param {OrderDates[]} orders 
 * @param {Date} targetDate 
 * @returns bool
 */
export function isDateInOrders(orders, targetDate) {
  const bst = new BinarySearchTree();
  bst.constructBalancedTree(orders);
  return dfs(bst.root, targetDate);
}

/**
 * Perform dfs to traverse the tree of orders
 * @param {TreeNode} node 
 * @param {Date} targetDate 
 * @returns bool
 */
function dfs(node, targetDate) {
  if (!node) {
    return false;
  }

  if (targetDate >= node.order.startDate && targetDate <= node.order.endDate) {
    return true;
  }

  if (targetDate < node.order.startDate) {
    return dfs(node.left, targetDate);
  } else {
    return dfs(node.right, targetDate);
  }
}

/**
 * Map the response we get from the backend to shop item list
 * @param {Response} response 
 * @returns {ShopItem[]}
 */
export function getShopItemsFromResponse(response){
  const shopItems = response.data.map(item => {
    return new ShopItem(
      item.objectId,
      item.userId,
      item.image,
      item.sellingPrice,
      item.rentingPricePerDay,
      item.title,
      item.shortDesc,
      item.status
    );
  });
  return shopItems;
}

/**
 * Map the response we get from the backend to bought item list
 * @param {Response} response 
 * @returns {BoughtItem[]}
 */
export function getBoughtItemsFromResponse(response){
  const boughtItems = response.data.map(item => {
    return new BoughtItem(
      item.objectId,
      item.userId,
      item.image,
      item.sellingPrice,
      item.rentingPricePerDay,
      item.title,
      item.shortDesc,
      item.status,
      item.orderDate
    );
  });
  return boughtItems;
}

/**
 * Map the response we get from the backend to rented item list
 * @param {Response} response 
 * @returns {RentedItem[]}
 */
export function getRentedItemsFromResponse(response){
  const rentedItems = response.data.map(item => {
    return new RentedItem(
      item.objectId,
      item.userId,
      item.image,
      item.sellingPrice,
      item.rentingPricePerDay,
      item.title,
      item.shortDesc,
      item.status,
      item.startDate,
      item.endDate,
      item.orderDate
    );
  });
  return rentedItems;
}
