import mongoose from "mongoose";

const userSchema = new mongoose.Schema( //mongoose.Schema() creates structure for MongoDB documents
    {
        name:{
            type: String,
            required : true,
            trim : true,
        },

        email : {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
        },

        password : {
            type: String,
            required : true,
            minlength : 6,
        },

    },
    {
        timestamps : true,
    }
);

const User = mongoose.model('User', userSchema);    //mongoose.model() creates actual model.

export default User;