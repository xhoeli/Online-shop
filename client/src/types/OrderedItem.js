import { ShopItem } from "./ShopItem";

export class OrderedItem extends ShopItem {
    constructor(objectId, userId, image, sellingPrice, rentingPricePerDay, title, shortDesc, status, orderDate){
        super(objectId, userId, image, sellingPrice, rentingPricePerDay, title, shortDesc, status);
        this.orderDate = orderDate;
    }

    // get the total amount of the order
    getTotalAmount(){
        return 'Total amount calculation not implemented';
    }
}