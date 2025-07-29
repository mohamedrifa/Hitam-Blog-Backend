const {default :mongoose}= require('mongoose');

const contactSchema=mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: {type: Date, default: Date.now}

})


exports.Contact= mongoose.model('Contact',contactSchema);