const mongoose = require('mongoose');
const { Schema } = mongoose;

const messageSchema = new Schema({
    sender: {type: Schema.Types.ObjectId, ref: 'User', required: true },
    room: {type: String, required: true, },      // This property points to a certain user id
    content: {type: String, required: true}
}, {timestamps: true});

const Message = mongoose.model('Message', messageSchema);
module.exports = Message;
