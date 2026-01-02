# 🚀 Abhinav Jadhav | Portfolio Website

A stunning, modern portfolio website built with React and FastAPI, showcasing my skills, projects, and professional journey.

## ✨ Features

- 🎨 **Modern UI/UX Design** - Clean, responsive interface with smooth animations
- ⚡ **React 19** - Latest React with hooks and modern patterns
- 🎭 **TailwindCSS & shadcn/ui** - Beautiful, customizable components
- 📱 **Fully Responsive** - Perfect on all devices
- 🌐 **FastAPI Backend** - Robust Python backend with MongoDB
- 📧 **Direct Contact** - Gmail integration for seamless communication
- 📄 **Resume Download** - One-click PDF download
- 🔗 **Social Links** - LinkedIn, GitHub integration
- 🎭 **AOS Animations** - Smooth scroll animations

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **TailwindCSS** - Styling
- **shadcn/ui** - Component library
- **React Router** - Navigation
- **AOS** - Animations
- **Axios** - HTTP client

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - Database
- **Pydantic** - Data validation
- **Motor** - Async MongoDB driver

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- MongoDB (optional for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abhinavjadhav/portfolio.git
   cd portfolio
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   npm start
   ```

3. **Backend Setup (Optional)**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn server:app --reload
   ```

### Environment Variables

**Backend (.env)**
```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="portfolio_db"
CORS_ORIGINS="http://localhost:3000"
```

**Frontend (.env)**
```env
REACT_APP_BACKEND_URL="http://localhost:8000"
```

## 📁 Project Structure

```
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── portfolio/
│   │   │       ├── Hero.js
│   │   │       ├── About.js
│   │   │       ├── Skills.js
│   │   │       ├── Projects.js
│   │   │       ├── Contact.js
│   │   │       └── Footer.js
│   │   ├── pages/
│   │   └── styles/
│   ├── public/
│   └── package.json
├── backend/
│   ├── server.py
│   └── requirements.txt
└── README.md
```

## 🎨 Features Showcase

### 🌟 Hero Section
- Animated typing effect
- Professional introduction
- Call-to-action buttons
- Social media links

### 💼 About Section
- Personal introduction
- Career journey
- Skills overview

### 🛠️ Skills Section
- Technical skills display
- Progress indicators
- Category organization

### 📂 Projects Section
- Project showcase
- Live demos
- Source code links

### 📞 Contact Section
- Contact form
- Direct email integration
- Social links
- Location information

## 🔧 Customization

### Adding Your Information
1. Update personal details in `Hero.js`
2. Modify skills in `Skills.js`
3. Add projects in `Projects.js`
4. Update contact info in `Contact.js` and `Footer.js`

### Changing Theme
- Modify TailwindCSS configuration in `tailwind.config.js`
- Update color scheme in CSS variables

## 📱 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
```

### Backend (Heroku/Railway)
```bash
cd backend
# Deploy using platform-specific instructions
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Connect With Me

- **Portfolio:** [Live Demo](https://your-portfolio-url.com)
- **LinkedIn:** [linkedin.com/in/abhinav-jadhav9611](https://linkedin.com/in/abhinav-jadhav9611)
- **GitHub:** [github.com/abhinavjadhav](https://github.com/abhinavjadhav)
- **Email:** [abhinavdj24@gmail.com](mailto:abhinavdj24@gmail.com)

---

⭐ **Star this repository if it helped you!**

Made with ❤️ and lots of ☕ by [Abhinav Jadhav](https://linkedin.com/in/abhinav-jadhav9611)
