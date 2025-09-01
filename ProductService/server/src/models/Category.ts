import { Schema, model, Document, Types} from 'mongoose'

export interface ICategory extends Document {
    name:string,
    products:Types.ObjectId[],
    createdAt:Date,
    updatedAt:Date
}

const categorySchema = new Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    products:[{
        type:Schema.Types.ObjectId,
        ref:'Product'
    }]
},{
    timestamps:true
})

export const Category = model<ICategory>('Category', categorySchema)