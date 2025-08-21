import mongoose from 'mongoose';

const RecipeSchema = new mongoose.Schema({
  cuisine: { type: String, index: true },
  title: { type: String, index: true },
  rating: { type: Number, index: true },
  prep_time: { type: Number },
  cook_time: { type: Number },
  total_time: { type: Number, index: true },
  description: { type: String },
  nutrients: { type: Object },
  serves: { type: String },
  calories_numeric: { type: Number, index: true }
}, { timestamps: false, versionKey: false });

// For faster "title contains" search
RecipeSchema.index({ title: 'text' });

export default mongoose.model('Recipe', RecipeSchema);
