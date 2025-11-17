const mongoose = require('../db')
const { Schema } = mongoose
const bcrypt = require('bcrypt');

const commonSchema = ({
    type: String,
    trim: true,

})

const userSchema = new Schema({

    name: { ...commonSchema },
    lname: { ...commonSchema },
    email: { ...commonSchema, unique: true },
    password: { ...commonSchema },
    blog: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Blog' }]

})

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next(); // Avoid rehashing on update
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

const User = mongoose.model("User", userSchema);

module.exports = User;