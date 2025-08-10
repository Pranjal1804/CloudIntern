# Event Management Platform

A full-stack **Event Management Platform** with:
- AWS Lambda (Serverless backend)
- API Gateway (REST endpoints)
- DynamoDB (Event data storage)
- S3 (Image uploads for banners)
- React frontend (Vite + pnpm)
- Presigned URL uploads for secure image handling

---

## 🚀 Features
- **Create Event** with title, description, date, and banner image
- **View Events** with dynamic data from DynamoDB
- **Secure Image Uploads** via S3 Presigned URLs
- **Serverless Architecture** – No EC2 or dedicated servers needed
- **Scalable and cost-efficient** due to AWS serverless model

---

## 📦 Tech Stack
**Frontend**
- React (Vite)
- TailwindCSS (optional for styling)
- Axios for API requests
- pnpm for package management

**Backend**
- AWS Lambda (Node.js 18.x)
- API Gateway
- AWS SDK v2
- DynamoDB (NoSQL database)
- Amazon S3 (image storage)

---

## 🗂 Project Structure

project/
│── backend/
│ ├── getEvents/ # Lambda for fetching all events
│ ├── getEventById/ # Lambda for fetching a single event
│ ├── createEvent/ # Lambda for creating events
│ ├── getPresignedUrl/ # Lambda for S3 image upload
│
│── frontend/
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # Event listing & creation pages
│ │ ├── services/ # API call functions
│ │ ├── App.jsx
│ │ ├── main.jsx
│
│── README.md

---

## ⚙️ Setup Instructions

### **Backend**
1. Clone the repo & navigate to `backend` folder
2. Upload all the zip folders  to each lambda function.
3. Set up AWS resources:

   DynamoDB table: Name it events (primary key: eventId)

   S3 bucket: event-images-<yourname> with public read access for /events/* folder

   API Gateway: Link endpoints to respective Lambda functions

   Add environment variables in Lambda:
   ```
   BUCKET_NAME=event-images-<yourname>
   TABLE_NAME=events
   ```
---
### **Frontend**
1. Navigate  out of  the backend  folder.
```
cd ../
```
2. Create a .env file  and add your API Gateway link:
```
VITE_API_URL=
```
3. Run the server
```
pnpm  run dev
or
npm  run dev
```

