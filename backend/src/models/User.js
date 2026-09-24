// Mongoose for the schemas and bcryptjs for encrypting passwords
const mongoose = require('mongoose');
const { Schema } = mongoose;
const bcrypt = require('bcryptjs');

const userSchema = new Schema({
    username: {type: String, required: true, unique: true, trim: true},
    password: {type: String, required:true},
    email: {type: String, required:true, unique: true, lowercase: true}, // lowercase:true might be changed
    avatar: {type: String, default:''}
});

// Password encryptation BEFORE inserting in the database
userSchema.pre('save', async function() {
    if(!this.isModified('password')) return;
    try {
        // salt in mongoose is used to give different hashed to the same password
        const salt = await bcrypt.genSalt(10);      // 10 is also the default parameter. Change if it's too much to compute
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        console.error(error);
    }
});

// Comparing passwords in the loggin
userSchema.methods.matchPassword = async function(inputPassword){
    return await bcrypt.compare(inputPassword, this.password);
};

const User = mongoose.model('User', userSchema);

module.exports = User;