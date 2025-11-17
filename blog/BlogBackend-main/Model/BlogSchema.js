const mongoose = require('mongoose');
const { Schema } = mongoose;

const commonSchema = {
    type: String,
    trim: true,
};

// If you want to set a default value for description
const BlogSchema = new Schema({
    title: { ...commonSchema },
    description: {
        ...commonSchema,
    },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]
});



const Blog = mongoose.model("Blog", BlogSchema);
module.exports = Blog;
