import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
   {
      title: {
         type: String,
         required: [true, 'Gallery title is required'],
         trim: true,
         maxLength: [200, 'Title cannot be more than 200 characters'],
      },
      location: {
         type: String,
         required: [true, 'Location is required'],
         trim: true,
      },
      date: {
         type: String,
         required: [true, 'Date is required'],
         trim: true,
      },
      description: {
         type: String,
         required: [true, 'Description is required'],
         trim: true,
         maxLength: [1000, 'Description cannot be more than 1000 characters'],
      },
      image: {
         type: String,
         required: [true, 'Image URL is required'],
         trim: true,
      },
      publicId: {
         type: String,
         required: [true, 'Image public ID is required'],
         trim: true,
      },
      category: {
         type: String,
         required: [true, 'Category is required'],
         enum: [
            'Adventure',
            'Cultural',
            'Beach',
            'Mountain',
            'Wildlife',
            'Heritage',
            'Spiritual',
            'Nature',
         ],
      },
      batch: {
         type: String,
         trim: true,
         default: null,
      },
      clientName: {
         type: String,
         trim: true,
         default: null,
      },
      tags: {
         type: [String],
         default: [],
      },
      aspectRatio: {
         type: String,
         default: '4/3',
         enum: ['16/9', '4/3', '3/4', '1/1'],
      },
      isActive: {
         type: Boolean,
         default: true,
      },
   },
   {
      timestamps: true,
   }
);

// Indexes for better query performance
gallerySchema.index({ category: 1, isActive: 1 });
gallerySchema.index({ createdAt: -1 });
gallerySchema.index({ title: 'text', location: 'text', description: 'text' });

const Gallery = mongoose.model('Gallery', gallerySchema);

export default Gallery;
