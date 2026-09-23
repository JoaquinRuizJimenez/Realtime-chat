const { use } = require('react');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc Function for registering new users. Throws error if user data is invalid or email|username is already in use.
// @route POST /api/auth/register
const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        //Check user doesn't exists already
        const userExists = await User.findOne({ $or: [{email}, {username}] });
        if(userExists){
            return res.status(400).json({message:'The user is already registered (via email or username)'});
        }

        const user = await User.create({username, email, password});    // Create the user
        if(user){
            res.status(201).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id)
            });
        }
        else{       
            res.status(400).json({message: "User data not valid"});
        }


    } catch (error) {
        res.status(500).json({message: error.message});
    }


};

// @desc Function for handling the user logins. Needs email and password.
// @route POST api/auth/login
const loginUser = async (req,res) => {

    const { email, password } = req.body;

    try {
        const user = User.findOne({ email });
        if(user && (await User.matchPassword(password))){
            res.status(200).json({
                _id: user._id,
                username: user.username,
                email: user.email,
                token: generateToken(user._id)
            });
        }
        else{
            res.status(400).json({message: "User not found or password incorrect"});
        }
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

module.exports = {registerUser, loginUser};