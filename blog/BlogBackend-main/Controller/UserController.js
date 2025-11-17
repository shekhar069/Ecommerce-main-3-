const User = require("../Model/UserSchema");
const bcrypt = require('bcrypt');
const fs = require('fs')
const path = require('path')
const { generateToken } = require('../jwt')

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

  // Generate token here, etc.
    // Create token payload (don't put password in payload)
    const token = generateToken({ id: user._id, email: user.email });

    // Remove password before returning user object
    const userObj = user.toObject();
    delete userObj.password;

    res.status(200).json({ message: 'Login successful', token, user: userObj });
};

exports.userCreate = async (req, res) => {
    try {
        const { name, lname, email, password } = req.body;

        // Basic validation
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        // Check if user already exists
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ success: false, message: 'User with this email already exists' });
        }

        // Use new + save to trigger pre-save hooks reliably
        const newUser = new User({ name, lname, email, password });
        const savedUser = await newUser.save();

        // write to JSON storage (safe copy - do not store password in json file)
        try {
            const dataDir = path.join(__dirname, '..', 'data');
            if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
            const file = path.join(dataDir, 'users.json');
            let users = [];
            if (fs.existsSync(file)) {
                const raw = fs.readFileSync(file, 'utf8') || '[]';
                users = JSON.parse(raw);
            }
            const safeUser = { _id: savedUser._id, name: savedUser.name, lname: savedUser.lname, email: savedUser.email };
            users.push(safeUser);
            fs.writeFileSync(file, JSON.stringify(users, null, 2), 'utf8');
        } catch (fsErr) {
            // Logging only - don't fail the request because of the JSON fallback
            console.error('Failed to write JSON user storage:', fsErr.message);
        }

        const returned = savedUser.toObject();
        delete returned.password;

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            user: returned
        });

    } catch (error) {
        console.log(error, "Error creating User");
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });
    }
}

exports.getUser = async (req, res) => {
    try {
        const user = await User.find();
        return res.status(200).json(user);
    } catch (error) {
        console.log(error, "Error getting User");
    }
}

exports.getParticularUser = async (req, res) => {
    try {
        // Destructure the id directly from req.params
        const { id } = req.params;

        // Find the user by id
        const user = await User.findById(id).populate({
            path: 'blog',
            model: 'Blog',
            populate: {
                path: 'user',
                model: 'User'
            },
            populate: {
                path: 'comments',
                model: 'Comment',
                populate: {
                    path: 'userId',
                    model: 'User'
                }
            }
        })

        // Return the user data
        return res.status(200).json(user);

   } catch (error) {
    console.log(error, "Error creating User");
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error.message
    });
}


};

exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const { name, lname, email, password } = req.body;
        // Use findById + assign + save so pre('save') middleware hashes password if changed
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ success: false, message: 'User not found' });

        if (name !== undefined) user.name = name;
        if (lname !== undefined) user.lname = lname;
        if (email !== undefined) user.email = email;
        if (password !== undefined) user.password = password; // pre-save will hash

        const saved = await user.save();
        const savedObj = saved.toObject();
        delete savedObj.password;

        return res.status(200).json({ success: true, message: 'User updated successfully', user: savedObj });
    } catch (error) {
        console.log(error, "Error updating User");
        return res.status(500).json({ success: false, message: 'Internal server error', error: error.message });
   
    }
}
