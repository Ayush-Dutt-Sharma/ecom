import { Schema, model, Document } from "mongoose";

export interface IPrice extends Document {
    currency:string,
    value:number,
    createdAt:Date,
    updatedAt:Date
}

const priceSchema = new Schema({
    currency:{
        type:String,
        required:true,
        default:'Indian Rupee'
    },
    value:{
        type:Number,
        required:true,
        min:0
    }
},{
    timestamps:true
})

export const Price = model<IPrice>('Price',priceSchema)