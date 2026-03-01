# Gallery API Documentation

## Overview
The Gallery API provides endpoints for managing and displaying travel gallery items. It includes public routes for viewing gallery items and protected admin routes for CRUD operations.

---

## Public Routes

### 1. Get All Gallery Items
Get paginated gallery items with optional filters.

**Endpoint:** `GET /api/gallery`

**Query Parameters:**
- `page` (optional, default: 1) - Page number
- `limit` (optional, default: 12) - Items per page
- `category` (optional) - Filter by category (Adventure, Cultural, Beach, Mountain, Wildlife, Heritage, Spiritual, Nature)
- `search` (optional) - Search in title, location, description, or tags
- `sortBy` (optional, default: createdAt) - Field to sort by
- `order` (optional, default: desc) - Sort order (asc/desc)
- `batch` (optional) - Filter by batch name

**Example Request:**
```bash
GET /api/gallery?page=1&limit=12&category=Adventure&search=himalaya
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64abc123...",
      "title": "Sunrise at Taj Mahal",
      "location": "Agra, Uttar Pradesh",
      "date": "Nov 2025",
      "description": "Our honeymoon trip to the iconic Taj Mahal...",
      "images": [
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
      ],
      "category": "Heritage",
      "batch": "Batch 2025-A",
      "clientName": "Priya & Rajesh Kumar",
      "tags": ["Honeymoon", "UNESCO", "Romance", "Heritage"],
      "aspectRatio": "4/3",
      "isActive": true,
      "createdAt": "2025-11-15T10:30:00.000Z",
      "updatedAt": "2025-11-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 50,
    "itemsPerPage": 12,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---

### 2. Get Single Gallery Item
Get details of a specific gallery item.

**Endpoint:** `GET /api/gallery/:id`

**Example Request:**
```bash
GET /api/gallery/64abc123def456789
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64abc123...",
    "title": "Sunrise at Taj Mahal",
    "location": "Agra, Uttar Pradesh",
    "date": "Nov 2025",
    "description": "Our honeymoon trip...",
    "images": ["https://..."],
    "category": "Heritage",
    "batch": "Batch 2025-A",
    "clientName": "Priya & Rajesh Kumar",
    "tags": ["Honeymoon", "UNESCO"],
    "aspectRatio": "4/3",
    "isActive": true,
    "createdAt": "2025-11-15T10:30:00.000Z",
    "updatedAt": "2025-11-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Gallery item not found"
}
```

---

### 3. Get Gallery Categories
Get all available categories with item counts.

**Endpoint:** `GET /api/gallery/categories/list`

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    { "name": "All", "count": 50 },
    { "name": "Adventure", "count": 12 },
    { "name": "Cultural", "count": 8 },
    { "name": "Beach", "count": 10 },
    { "name": "Mountain", "count": 7 },
    { "name": "Wildlife", "count": 5 },
    { "name": "Heritage", "count": 6 },
    { "name": "Spiritual", "count": 4 },
    { "name": "Nature", "count": 8 }
  ]
}
```

---

### 4. Get Gallery Batches
Get all available batch names.

**Endpoint:** `GET /api/gallery/batches/list`

**Success Response (200):**
```json
{
  "success": true,
  "data": ["Batch 2025-A", "Batch 2025-B", "Summer 2025", "Winter 2025"]
}
```

---

## Admin Routes (Protected)

All admin routes require authentication. Include the admin token in the request:
- **Cookie:** `adminToken`
- **Header:** `Authorization: Bearer <token>`

### 5. Create Gallery Item
Create a new gallery item.

**Endpoint:** `POST /api/admin/gallery`

**Authentication Required:** Yes

**Request Body:**
```json
{
  "title": "Sunrise at Taj Mahal",
  "location": "Agra, Uttar Pradesh",
  "date": "Nov 2025",
  "description": "Our honeymoon trip to the iconic Taj Mahal was absolutely magical.",
  "images": [
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800"
  ],
  "category": "Heritage",
  "batch": "Batch 2025-A",
  "clientName": "Priya & Rajesh Kumar",
  "tags": ["Honeymoon", "UNESCO", "Romance", "Heritage"],
  "aspectRatio": "4/3"
}
```

**Required Fields:**
- `title` (string, max 200 characters)
- `location` (string)
- `date` (string)
- `description` (string, max 1000 characters)
- `images` (array of strings, at least 1 image URL)
- `category` (string, one of: Adventure, Cultural, Beach, Mountain, Wildlife, Heritage, Spiritual, Nature)

**Optional Fields:**
- `batch` (string)
- `clientName` (string)
- `tags` (array of strings)
- `aspectRatio` (string, one of: 16/9, 4/3, 3/4, 1/1, default: 4/3)

**Success Response (201):**
```json
{
  "success": true,
  "message": "Gallery item created successfully",
  "data": {
    "_id": "64abc123...",
    "title": "Sunrise at Taj Mahal",
    "location": "Agra, Uttar Pradesh",
    ...
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please provide all required fields: title, location, date, description, images, and category"
}
```

---

### 6. Get All Gallery Items (Admin)
Get all gallery items including inactive ones.

**Endpoint:** `GET /api/admin/gallery`

**Authentication Required:** Yes

**Query Parameters:**
- Same as public route, plus:
- `isActive` (optional) - Filter by active status (true/false)

**Example Request:**
```bash
GET /api/admin/gallery?page=1&limit=20&isActive=false
```

**Success Response (200):** Same as public route

---

### 7. Get Single Gallery Item (Admin)
Get details of a specific gallery item (including inactive).

**Endpoint:** `GET /api/admin/gallery/:id`

**Authentication Required:** Yes

**Success Response (200):** Same as public route

---

### 8. Update Gallery Item
Update an existing gallery item.

**Endpoint:** `PUT /api/admin/gallery/:id`

**Authentication Required:** Yes

**Request Body:** (all fields optional)
```json
{
  "title": "Updated Title",
  "location": "Updated Location",
  "date": "Dec 2025",
  "description": "Updated description",
  "images": ["https://..."],
  "category": "Adventure",
  "batch": "Batch 2025-B",
  "clientName": "John Doe",
  "tags": ["Updated", "Tags"],
  "aspectRatio": "16/9",
  "isActive": true
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Gallery item updated successfully",
  "data": {
    "_id": "64abc123...",
    ...
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Gallery item not found"
}
```

---

### 9. Delete Gallery Item
Permanently delete a gallery item.

**Endpoint:** `DELETE /api/admin/gallery/:id`

**Authentication Required:** Yes

**Success Response (200):**
```json
{
  "success": true,
  "message": "Gallery item deleted successfully"
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Gallery item not found"
}
```

---

### 10. Bulk Delete Gallery Items
Delete multiple gallery items at once.

**Endpoint:** `POST /api/admin/gallery/bulk-delete`

**Authentication Required:** Yes

**Request Body:**
```json
{
  "ids": ["64abc123...", "64def456...", "64ghi789..."]
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Successfully deleted 3 gallery item(s)",
  "deletedCount": 3
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Please provide an array of gallery item IDs"
}
```

---

### 11. Toggle Gallery Item Active Status
Toggle the active/inactive status of a gallery item.

**Endpoint:** `PATCH /api/admin/gallery/:id/toggle-active`

**Authentication Required:** Yes

**Success Response (200):**
```json
{
  "success": true,
  "message": "Gallery item activated successfully",
  "data": {
    "_id": "64abc123...",
    "isActive": true,
    ...
  }
}
```

---

### 12. Get Gallery Statistics
Get statistical information about gallery items.

**Endpoint:** `GET /api/admin/gallery/stats`

**Authentication Required:** Yes

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalItems": 50,
    "activeItems": 45,
    "inactiveItems": 5,
    "categoryCounts": [
      { "_id": "Adventure", "count": 12 },
      { "_id": "Heritage", "count": 10 },
      ...
    ],
    "recentItems": [
      {
        "_id": "64abc123...",
        "title": "Recent Item",
        "location": "Location",
        "category": "Adventure",
        "createdAt": "2025-11-15T10:30:00.000Z"
      },
      ...
    ]
  }
}
```

---

## Data Model Schema

### Gallery Item Schema
```javascript
{
  title: String (required, max 200 chars)
  location: String (required)
  date: String (required)
  description: String (required, max 1000 chars)
  images: [String] (required, at least 1)
  category: String (required, enum)
  batch: String (optional)
  clientName: String (optional)
  tags: [String] (optional, default: [])
  aspectRatio: String (enum: 16/9, 4/3, 3/4, 1/1, default: 4/3)
  isActive: Boolean (default: true)
  createdAt: Date (auto-generated)
  updatedAt: Date (auto-generated)
}
```

### Valid Categories
- Adventure
- Cultural
- Beach
- Mountain
- Wildlife
- Heritage
- Spiritual
- Nature

### Valid Aspect Ratios
- 16/9 (Landscape wide)
- 4/3 (Standard landscape)
- 3/4 (Portrait)
- 1/1 (Square)

---

## Error Codes

- **200** - Success
- **201** - Created successfully
- **400** - Bad request / Validation error
- **401** - Unauthorized (admin authentication required)
- **404** - Resource not found
- **500** - Internal server error

---

## Example Usage

### Frontend Integration Example

```javascript
// Fetch gallery items with pagination
const fetchGalleryItems = async (page = 1, category = 'All') => {
  try {
    const response = await fetch(
      `/api/gallery?page=${page}&limit=12&category=${category}`
    );
    const data = await response.json();
    
    if (data.success) {
      console.log('Gallery items:', data.data);
      console.log('Pagination:', data.pagination);
    }
  } catch (error) {
    console.error('Error fetching gallery:', error);
  }
};

// Create gallery item (admin)
const createGalleryItem = async (itemData, adminToken) => {
  try {
    const response = await fetch('/api/admin/gallery', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify(itemData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('Gallery item created:', data.data);
    }
  } catch (error) {
    console.error('Error creating gallery item:', error);
  }
};
```

---

## Notes

1. **Authentication**: Admin routes require a valid admin token obtained from the login endpoint.

2. **Pagination**: Default page size is 12 items. You can adjust this with the `limit` parameter.

3. **Search**: The search parameter performs case-insensitive search across title, location, description, and tags.

4. **Image URLs**: Store only image URLs, not base64 encoded images. Use a CDN or cloud storage service for images.

5. **Active Status**: Inactive items are hidden from public routes but visible in admin routes.

6. **Indexing**: The model includes indexes on `category`, `isActive`, `createdAt`, and text search fields for optimal query performance.

7. **Validation**: The API performs comprehensive validation on all inputs. Check the error messages for specific validation failures.
