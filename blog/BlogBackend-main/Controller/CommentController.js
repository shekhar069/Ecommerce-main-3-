// const { Schema } = require("mongoose");
const Blog = require("../Model/BlogSchema");
const Comment = require("../Model/CommentSchema");

exports.commentCreate = async (req, res) => {
    try {

        const { comment, blogId, userId } = req.body;
        console.log(comment, blogId, userId, "this is comment");

        const commentData = await Comment.create({
            comment, blogId, userId
        });

        // 2. Push the comment into the Blog's comments array
        await Blog.findByIdAndUpdate(blogId, {
            $push: { comments: commentData._id }
        });


        if (commentData) {
            return res.status(200).json({
                success: true,
                message: "comment created successfully",
                commentData
            })
        } else {
            return res.status(400).json(commentData)
        }

    } catch (error) {
        console.log(error, "Error creating Comment");
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message
        })

    }
}

exports.getAllComments = async (req, res) => {
    try {
        const commentData = await Comment.find({})
            .populate("userId") // The user who commented
            .populate({
                path: "blogId", // The blog being commented on
                populate: {
                    path: "user", // The author of the blog
                    model: "User"  // Optional if Mongoose can infer the model
                }
            });

        // console.log(commentData, "this is comment data");
        // return res.status(200).json(commentData)


        // Optional: Transform the data before sending, or just send raw
        // You can uncomment the transformation below if you want a cleaner response format

        const formattedComments = commentData.map(comment => ({
            commentText: comment.comment,
            commenter: {
                name: comment.userId.name,
                email: comment.userId.email
            },
            blog: {
                title: comment.blogId.title,
                author: {
                    name: comment.blogId.user.name,
                    email: comment.blogId.user.email
                }
            }
        }));

        return res.status(200).json(formattedComments);


        // Sending full populated data
        // return res.status(200).json(commentData);

    } catch (error) {
        console.error("Error while fetching all comments:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
};


exports.deleteComment = async (req, res) => {
    try {

        const deletedId = req.params.id;
        console.log(deletedId, "this is deleted id");


        const DeletedData = await Comment.findByIdAndDelete(deletedId)
        res.status(200).json({
            success: true,
            message: "Comment Deleted Successfully",
            DeletedData
        })

    } catch (error) {
        console.log(error, "Error While Deleting the Comment");
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}