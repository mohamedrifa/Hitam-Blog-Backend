# Hitam Blog API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## 📌 Endpoints


### Register User
- **Method:** `POST`
- **URL:** `/auth/register`

#### 📤 Request Body:
```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

#### ✅ Sample Response:
```json
{
  "message": "User created",
  "user_id": "ObjectId"
}
```

---

### Login User
- **Method:** `POST`
- **URL:** `/auth/login`

#### 📤 Request Body:
```json
{
  "email": "string",
  "password": "string"
}
```

#### ✅ Sample Response:
```json
{
  "message": "Login successful",
  "user": {
    "_id": "ObjectId",
    "name": "string",
    "email": "string",
    "role": "editor | admin"
  }
}
```

---

### Create Blog
- **Method:** `POST`
- **URL:** `/blogs`

#### 📤 Request Body:
```json
{
  "title": "string",
  "slug": "string (unique)",
  "content": "HTML string",
  "cover_image_url": "URL string",
  "status": "draft | published",
  "published_at": "ISO timestamp",
  "website_code": "string",
  "website_name": "string",
  "user_id": "ObjectId",
  "galleryImages": [
    {
      "image_url": "URL string",
      "caption": "string",
      "alt_text": "string"
    }
  ]
}
```

#### ✅ Sample Response:
```json
{
  "_id": "ObjectId",
  "status": "draft"
}
```

---

### Get All Blogs by User
- **Method:** `GET`
- **URL:** `/blogs/all?user_id=ObjectId`

#### 📤 Request Body:
```json
{}
```

#### ✅ Sample Response:
```json
"[Array of blog objects]"
```

---

### Get Draft Blogs by User
- **Method:** `GET`
- **URL:** `/blogs/drafts?user_id=ObjectId`

#### 📤 Request Body:
```json
{}
```

#### ✅ Sample Response:
```json
"[Array of draft blogs]"
```

---

### Update Blog
- **Method:** `PUT`
- **URL:** `/blogs/:blog_id`

#### 📤 Request Body:
```json
{
  "title": "string (optional)",
  "content": "string (optional)",
  "status": "draft | published (optional)",
  "user_id": "ObjectId"
}
```

#### ✅ Sample Response:
```json
"Updated blog object"
```

---

### Delete Blog
- **Method:** `DELETE`
- **URL:** `/blogs/:blog_id`

#### 📤 Request Body:
```json
{
  "user_id": "ObjectId"
}
```

#### ✅ Sample Response:
```json
"Deleted confirmation"
```

---

### Get Blogs by Website
- **Method:** `GET`
- **URL:** `/blogs/published?site=website_code`

#### 📤 Request Body:
```json
{}
```

#### ✅ Sample Response:
```json
"[Array of published blogs]"
```

---

### Add Comment
- **Method:** `POST`
- **URL:** `/blogs/extras/comments`

#### 📤 Request Body:
```json
{
  "blog_id": "ObjectId",
  "name": "string",
  "email": "string",
  "content": "string"
}
```

#### ✅ Sample Response:
```json
"Saved comment object"
```

---

### Get Comments for Blog
- **Method:** `GET`
- **URL:** `/blogs/extras/comments/:blog_id`

#### 📤 Request Body:
```json
{}
```

#### ✅ Sample Response:
```json
"[Array of comments]"
```

---

### Like a Blog
- **Method:** `POST`
- **URL:** `/blogs/extras/likes`

#### 📤 Request Body:
```json
{
  "blog_id": "ObjectId",
  "email": "string"
}
```

#### ✅ Sample Response:
```json
{
  "message": "Liked"
}
```

---

### Unlike a Blog
- **Method:** `DELETE`
- **URL:** `/blogs/extras/likes`

#### 📤 Request Body:
```json
{
  "blog_id": "ObjectId",
  "email": "string"
}
```

#### ✅ Sample Response:
```json
{
  "message": "Unliked"
}
```

---

### Get Like Count
- **Method:** `GET`
- **URL:** `/blogs/extras/likes/count/:blog_id`

#### 📤 Request Body:
```json
{}
```

#### ✅ Sample Response:
```json
{
  "count": "integer"
}
```

---
