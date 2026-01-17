# 🏥 Mini Healthcare Support Web App

A modern, AI-powered healthcare support platform designed for NGOs to streamline patient support, volunteer management, and community engagement.

## 🌟 Features

### 1. **Patient Support System**
- Comprehensive patient registration form
- Medical history collection
- Urgency-based prioritization (Critical, High, Medium, Low)
- Automated response system based on urgency level
- 

### 2. **Volunteer Registration**
- Detailed volunteer onboarding
- Skills and expertise matching
- Availability tracking
- Background verification consent
- 

### 3. **Contact Management**
- Simple contact form for general inquiries
- Automated ticket generation
- Response time commitment (24-48 hours)

### 4. **AI Chatbot (Primary AI Feature)** 
- **Knowledge Base**: Comprehensive FAQ system covering:
  - Medical services information
  - Appointment scheduling
  - Volunteer opportunities
  - Emergency protocols
  - Contact information
- **Intelligent Responses**: Context-aware responses based on user input
- **Quick Replies**: Pre-defined buttons for common queries
- **24/7 Availability**: Instant responses to user questions
- **Typing Indicators**: Human-like conversation experience

### 5. **Automation Features**
- **Auto-Response System**: Generates personalized responses based on:
  - Form type (Patient/Volunteer/Contact)
  - Urgency level
  - Support type
- **Reference ID Generation**: Automatic unique ID creation
- **LocalStorage Database**: Client-side data persistence

## 🛠️ Tech Stack

### Frontend
- **HTML5**: Semantic markup and accessibility
- **CSS3**: Modern styling with:
  - CSS Variables for theming
  - Flexbox & Grid layouts
  - Animations and transitions
  - Responsive design (Mobile-first)
- **JavaScript (ES6+)**: No frameworks, pure JavaScript for:
  - DOM manipulation
  - Event handling
  - AI chatbot logic
  - Form validation
  - Data processing

### AI & Automation
- **Knowledge Base System**: Structured response database

### Storage
- **LocalStorage API**: Client-side data persistence for demo purposes

## 🎯 NGO Use-Case

### Problem Statement
Healthcare NGOs face challenges in:
- Managing high volumes of patient support requests
- Screening and matching volunteers efficiently
- Providing 24/7 information access
- Prioritizing critical cases
- Reducing manual administrative work
this is under construction.just it is a prototype.

### Solution Provided
1. **Patient Triage**: Automated urgency assessment ensures critical cases get immediate attention
2. **Volunteer Optimization**: AI matching system suggests appropriate departments based on skills
3. **24/7 Support**: AI chatbot handles common queries without human intervention
4. **Efficiency**: Reduces response time from hours to minutes for initial contact
5. **Scalability**: Can handle unlimited simultaneous users without additional staff

### Real-World Applications
- **Free Healthcare Clinics**: Patient intake and appointment scheduling
- **Medical Missions**: Volunteer coordination and resource allocation
- **Crisis Response**: Emergency case prioritization
- **Community Health Programs**: Public information and education
- **Telemedicine Initiatives**: Initial screening and routing

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or server required!

### Running the Application

1. **Clone or Download** this repository
   ```bash
   git clone <repository-url>
   cd Internshala_Task
   ```

2. **Open in Browser**
   - Simply double-click `index.html`
   - Or right-click → Open with → Your Browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```

3. **Access the App**
   - Open `http://localhost:8000` (if using local server)
   - Or directly open the HTML file

## 📄 File Structure

```
Internshala_Task/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript logic and AI
└── README.md          # Documentation
```

## 🤝 Contributing

This is a demo project for an internship task. Suggestions and improvements are welcome!

