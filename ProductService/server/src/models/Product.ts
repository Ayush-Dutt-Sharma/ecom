import {Schema, model, Document, Types} from 'mongoose'

export interface IProduct extends Document{
    title:string,
    description:string,
    image:string,
    inventoryCount:number,
    categoryId:Types.ObjectId,
    priceId:Types.ObjectId,
    createdAt:Date,
    updatedAt:Date
}

const productSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    inventoryCount:{
        type:Number,
        required:true,
        min:0
    },
    categoryId:{
        type:Schema.Types.ObjectId,
        ref:'Category',
        required:true
    },
    priceId:{
        type:Schema.Types.ObjectId,
        ref:'Price',
        required:true
    }
},{
    timestamps:true
})

export const Product = model<IProduct>('Product',productSchema)