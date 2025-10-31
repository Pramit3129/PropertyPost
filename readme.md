# 📸 PhotoAgent - AI-Powered Image Analysis Platform

An intelligent photo analysis application that uses Google's Gemini AI to provide detailed descriptions and insights about uploaded images. The application features a beautiful, Instagram-like social media interface for sharing AI-generated image analyses.

## ✨ Features

- **🤖 AI-Powered Analysis**: Advanced image analysis using Google Gemini AI
- **📱 Social Media UI**: Instagram-like post interface for displaying results
- **🖼️ Image Processing**: Automatic image optimization using Sharp
- **📱 Responsive Design**: Works seamlessly across all devices
- **⚡ Real-time Processing**: Fast image analysis with loading indicators
- **🎨 Modern UI**: Beautiful Tailwind CSS design with smooth animations
- **🔄 Live Preview**: Instant image preview before analysis

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Multer** - File upload handling
- **Sharp** - Image processing and optimization
- **Google Gemini AI** - Image analysis and description generation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript features
- **HTML5** - Semantic markup
- **CSS3** - Modern styling

### Development Tools
- **ESLint** - Code linting
- **Git** - Version control
- **npm** - Package management

## 📁 Project Structure

```
photoAgent/
├── backend/
│   ├── controller.js          # AI processing logic
│   ├── index.js              # Express server setup
│   ├── package.json          # Backend dependencies
│   ├── .env                  # Environment variables
│   ├── images/               # Sample images
│   ├── processed/            # Processed images
│   └── temp/                 # Temporary file storage
├── frontend/
│   ├── index.html            # Social media post demo
│   ├── package.json          # Frontend dependencies
│   └── frontend/
│       ├── src/
│       │   ├── App.jsx       # Main React application
│       │   ├── main.jsx      # React entry point
│       │   └── index.css     # Global styles
│       ├── public/           # Static assets
│       ├── package.json      # React app dependencies
│       └── vite.config.js    # Vite configuration
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Google Gemini API key

### 1. Clone the Repository
```bash
git clone <repository-url>
cd photoAgent
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

### 3. Frontend Setup
```bash
cd ../frontend/frontend
npm install
```

## 🚀 Running the Application

### Start Backend Server
```bash
cd backend
npm start
# or for development with auto-restart
npm run dev
```
Backend will run on `http://localhost:3000`

### Start Frontend Development Server
```bash
cd frontend/frontend
npm run dev
```
Frontend will run on `http://localhost:5173`

### Access the Application
- **Main App**: `http://localhost:5173`
- **Demo Post**: `http://localhost:5173/../index.html`

## 📋 API Endpoints

### POST `/image`
Analyzes an uploaded image using Gemini AI.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: Form data with `image` field

**Response:**
```json
{
  "description": "AI-generated description of the image",
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "success": false
}
```

## 🎨 Key Features Breakdown

### Image Processing Pipeline
1. **Upload**: User selects image file
2. **Validation**: File type and size validation
3. **Processing**: Sharp optimization (resize, format conversion)
4. **AI Analysis**: Gemini AI generates detailed description
5. **Response**: Formatted result with social media post UI

### UI Components
- **File Upload**: Custom styled file input with drag-and-drop
- **Image Preview**: Real-time preview with responsive sizing
- **Loading States**: Animated spinners and progress indicators
- **Social Post**: Instagram-like result display with:
  - User avatar and metadata
  - AI-generated caption with hashtags
  - Interactive buttons (like, comment, share, save)
  - Engagement metrics and comments

### Responsive Design
- **Mobile-first**: Optimized for mobile devices
- **Tablet**: Adapted layout for medium screens
- **Desktop**: Full-featured experience with grid layout
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🔧 Environment Variables

### Backend (.env)
```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
NODE_ENV=development
```

## 🧪 Development Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start with nodemon (auto-restart)
```

### Frontend
```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 📱 Usage

1. **Open the application** in your web browser
2. **Upload an image** using the file input or drag-and-drop
3. **Click "Analyze Image"** to start AI processing
4. **View results** in the beautiful social media post format
5. **Interact** with the post using like, comment, share buttons

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Google Gemini AI** for powerful image analysis capabilities
- **Sharp** for efficient image processing
- **React** and **Tailwind CSS** for beautiful UI components
- **Vite** for fast development experience

## 📞 Support

For support, email [your-email@example.com] or create an issue in the repository.

---

**Built with ❤️ using React, Node.js, and AI**