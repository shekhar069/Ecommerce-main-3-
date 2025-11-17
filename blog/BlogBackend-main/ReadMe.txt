📘 Example:
You have three collections:

Users

Posts

Comments

Relationships:

A Post is created by a User.

A Comment is written by a User, and belongs to a Post.

⚙️ Relationships:
Post has: title, content, author (ref to User)

Comment has: text, post (ref to Post), user (ref to User)

🧩 Use populate() to:
Get all comments on a post

Each comment should include:

The user who wrote it (via user)

The post it belongs to (via post), which also includes the post’s author





SECOND STEP 


Post Creation:

A User (let's call them User A) creates a Post.

Commenting:

Any other user (say User B, User C, etc.) can comment on the post, not just the one who created it. So, users who are viewing the post can leave their comments.

When a user comments, their user ID will be stored in the user field of the Comment document.

Relationships:

A Post is created by User A.

User B, User C, etc., can leave comments on that post.

Each Comment will have a reference to the Post (the post it belongs to) and the User (the user who commented).

Flow:
User A creates a post.

User B and User C comment on User A's post.

When querying comments for a post, you'll use populate() to get:

The User who made the comment.

The Post on which the comment was made.