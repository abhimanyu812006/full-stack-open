import mongoose from 'mongoose'

const phoneNumberValidator = (value) => /^\d{2,3}-\d+$/.test(value)

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    minlength: 3,
    trim: true,
  },
  number: {
    type: String,
    required: true,
    minlength: 8,
    validate: {
      validator: phoneNumberValidator,
      message: 'phone number must contain two or three digits, a dash, and digits',
    },
  },
})

personSchema.set('toJSON', {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

export default mongoose.model('Person', personSchema)
