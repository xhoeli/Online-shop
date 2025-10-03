import { OrderedItem } from "./OrderedItem";

export class RentedItem extends OrderedItem {
    constructor(objectId, userId, image, sellingPrice, rentingPricePerDay, title,
        shortDesc, status, startDate, endDate, orderDate) {
        super(objectId, userId, image, sellingPrice, rentingPricePerDay, title, shortDesc, status, orderDate);
        this.startDate = startDate;
        this.endDate = endDate;
    }
    
    /**
    * Get the difference in days for this rent order
    * @returns {number} differenceInDays
    */
    numberDays() {
        const formatedStartDate = new Date(this.startDate);
        const formatedEndDate = new Date(this.endDate);

        const MILLISECONDS_PER_SECOND = 1000;
        const SECONDS_PER_MINUTE = 60;
        const MINUTES_PER_HOUR = 60;
        const HOURS_PER_DAY = 24;

        // Calculate the difference in milliseconds
        const differenceMs = formatedEndDate - formatedStartDate;

        // Convert to days
        const MILLISECONDS_PER_DAY = MILLISECONDS_PER_SECOND * SECONDS_PER_MINUTE * MINUTES_PER_HOUR * HOURS_PER_DAY;
        const differenceInDays = Math.ceil(differenceMs / MILLISECONDS_PER_DAY);
        return differenceInDays;
    }

    getTotalAmount() {
        return (this.rentingPricePerDay * this.numberDays(this.startDate, this.endDate))
    }
}