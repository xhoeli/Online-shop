import { OrderedItem } from "./OrderedItem";

export class BoughtItem extends OrderedItem {
   
    getTotalAmount(){
        return this.sellingPrice;
    }
}