export class ShopItem {
    constructor(objectId, userId, image, sellingPrice, rentingPricePerDay, title, shortDesc, status){
        this.objectId = objectId;
        this.userId = userId;
        this.image = image;
        this.sellingPrice = sellingPrice;
        this.rentingPricePerDay = rentingPricePerDay;
        this.title = title;
        this.shortDesc = shortDesc;
        this.status = status;
    }
}