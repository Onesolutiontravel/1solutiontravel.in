import mongoose from 'mongoose';

const isPositiveInteger = value => Number.isInteger(value) && value >= 1;

const packageSchema = new mongoose.Schema(
   {
      title: {
         type: String,
         required: [true, 'Package title is required'],
         trim: true,
         minlength: [3, 'Title must be at least 3 characters long'],
         maxlength: [200, 'Title cannot exceed 200 characters'],
      },
      category: {
         type: String,
         trim: true,
         enum: {
            values: [
               'Adventure',
               'Beach',
               'Honeymoon',
               'Family',
               'Wildlife',
               'Cultural',
               'Pilgrimage',
               'Hill Station',
               'International',
               'Domestic',
               'Other',
            ],
            message: '{VALUE} is not a valid category',
         },
      },
      duration: {
         type: String,
         trim: true,
         // Example: "5 Days 4 Nights", "3 Days", etc.
      },
      highlights: {
         type: [String],
         default: [],
         validate: {
            validator: function (arr) {
               return arr.length <= 20;
            },
            message: 'Cannot have more than 20 highlights',
         },
      },
      startingPrice: {
         type: Number,
         min: [0, 'Price cannot be negative'],
      },
      sequence: {
         type: Number,
         required: [true, 'Sequence is required'],
         min: [1, 'Sequence must be a positive integer greater than or equal to 1'],
         validate: {
            validator: isPositiveInteger,
            message: 'Sequence must be a positive integer greater than or equal to 1',
         },
      },
      description: {
         type: String,
         required: [true, 'Description is required'],
         trim: true,
         minlength: [10, 'Description must be at least 10 characters long'],
         maxlength: [5000, 'Description cannot exceed 5000 characters'],
      },
      images: {
         type: [String],
         default: [],
         validate: {
            validator: function (arr) {
               return arr.length <= 15;
            },
            message: 'Cannot have more than 15 images',
         },
      },
      publicIds: {
         type: [String],
         default: [],
         validate: {
            validator: function (arr) {
               return arr.length <= 15;
            },
            message: 'Cannot have more than 15 public IDs',
         },
      },
   },
   {
      timestamps: true, // Automatically adds createdAt and updatedAt
   }
);

packageSchema.pre('validate', async function (next) {
   if (!this.isNew) {
      return next();
   }

   try {
      const PackageModel = this.constructor;
      const maxSequenceDoc = await PackageModel.findOne({})
         .sort({ sequence: -1 })
         .select('sequence')
         .lean();

      const currentMaxSequence = isPositiveInteger(maxSequenceDoc?.sequence)
         ? maxSequenceDoc.sequence
         : 0;

      if (this.sequence === undefined || this.sequence === null) {
         this.sequence = currentMaxSequence + 1;
         return next();
      }

      this.sequence = Number(this.sequence);

      if (!isPositiveInteger(this.sequence)) {
         this.invalidate(
            'sequence',
            'Sequence must be a positive integer greater than or equal to 1'
         );
         return next();
      }

      const maxAllowedSequence = currentMaxSequence + 1;
      if (this.sequence > maxAllowedSequence) {
         this.invalidate(
            'sequence',
            `Sequence cannot exceed ${maxAllowedSequence} when creating a package`
         );
         return next();
      }

      next();
   } catch (error) {
      next(error);
   }
});

// Create indexes for faster queries
packageSchema.index({ sequence: 1 }, { unique: true });
packageSchema.index({ category: 1 });
packageSchema.index({ startingPrice: 1 });
packageSchema.index({ createdAt: -1 });
packageSchema.index({ category: 1, sequence: 1, createdAt: -1 });
packageSchema.index(
   {
      title: 'text',
      description: 'text',
      highlights: 'text',
   },
   {
      name: 'package_text_search',
      weights: {
         title: 10,
         description: 5,
         highlights: 2,
      },
   }
);

// Virtual for packageId (using _id)
packageSchema.virtual('packageId').get(function () {
   return this._id.toHexString();
});

// Ensure virtuals are included in JSON
packageSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      ret.packageId = ret._id;
      delete ret.__v;
      return ret;
   },
});

const Package = mongoose.model('Package', packageSchema);

export default Package;
