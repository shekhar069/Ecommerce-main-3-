const { Schema, default: mongoose } = require("mongoose");

const commonSchema = {
    type: String,
    required: true
}

const CommentShcema = new Schema({
    comment: { ...commonSchema },
    blogId: {
        type: Schema.Types.ObjectId, ref: "Blog"
    },
    userId: {
        type: Schema.Types.ObjectId, ref: "User"
    }
})

const Comment = mongoose.model("Comment", CommentShcema);
module.exports = Comment