// import mongoose, { Document, Schema } from 'mongoose';

// export interface ILeads extends Document {
//   name: string;
//   phone_number: string;
//   state:string;
//   city:string;
//   address:string;
// }

// const LeadsSchema: Schema = new Schema({
//   name: {
//     type: String,
//     required: [true, 'Name is required'],
//     trim: true,
//     maxlength: [250, 'Name cannot exceed 250 characters']
//   },
//   phone_number: {
//     type: String,
//     required: [true, 'Phone number is required'],

//     validate: {
//         validator: function (v: string) {
//         return /^[6-9]\d{9}$/.test(v);
//         },
//         message: 'Invalid Indian phone number'
//     }
//   },
//   state:{
//     type: mongoose.Schema.Types.ObjectId,
//     ref:'states',

//   },
//    city:{
//     type:String,
//     maxlength: [500, 'Address cannot exceed 500 characters']
//   },
//   address: {
//     type: String,
//     trim: true,
//     maxlength: [500, 'Address cannot exceed 500 characters']
//   }
// }, {
//   timestamps: true
// });

// export default mongoose.models.Leads || mongoose.model<ILeads>('Leads', LeadsSchema);

///////// New schema

import mongoose, { Document, Schema } from "mongoose";

export interface ILeads extends Document {
  type: "lead" | "inquiry";

  name: string;
  email?: string;
  mobile: string;

  location?: string;

  orderNumber?: string;
  feedback?: string;

  createdAt: Date;
  updatedAt: Date;
}

const LeadsSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["lead", "inquiry"],
      required: [true, "Type is required"],
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [250, "Name cannot exceed 250 characters"],
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    phone_number: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      validate: {
        validator: (v: string) => /^[6-9]\d{9}$/.test(v),
        message: "Invalid Indian phone number",
      },
    },

    location: {
      type: String,
      trim: true,
      maxlength: [500, "Location cannot exceed 500 characters"],
    },

    orderNumber: {
      type: String,
      trim: true,
    },

    products: [
      {
        product: {
          type: Schema.Types.Mixed,
        },
        sku: {
          type: Schema.Types.Mixed,
        },
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],

    feedback: {
      type: String,
      trim: true,
      maxlength: [2000, "Feedback cannot exceed 2000 characters"],
    },
  },
  {
    timestamps: true,
  },
);

LeadsSchema.index({ type: 1 });
LeadsSchema.index({ email: 1 });
LeadsSchema.index({ phone_number: 1 });

export default mongoose.models.Leads ||
  mongoose.model<ILeads>("Leads", LeadsSchema);
