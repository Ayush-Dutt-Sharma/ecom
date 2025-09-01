import { Schema, model, Types, Document } from "mongoose";

export interface IOrder extends Document {
    products: Types.ObjectId[],
    createdAt:Date,
    updatedAt:Date
}

const orderSchema = new Schema({
    products:[{
        type:Schema.Types.ObjectId,
        ref:'Product',
        required:true
    }]
},{
    timestamps: true
})

export const Order = model<IOrder>('Order', orderSchema)