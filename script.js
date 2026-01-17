// AI Chatbot Knowledge Base
const chatbotKnowledge = {
    greetings: ['hello', 'hi', 'hey', 'greetings'],
    services: ['service', 'services', 'offer', 'provide', 'help'],
    medical: ['medical', 'doctor', 'health', 'sick', 'illness', 'treatment', 'consultation'],
    volunteer: ['volunteer', 'join', 'help out', 'contribute'],
    emergency: ['emergency', 'urgent', 'critical', 'immediate'],
    appointment: ['appointment', 'schedule', 'book', 'meeting'],
    contact: ['contact', 'reach', 'phone', 'email', 'address'],
};

const chatbotResponses = {
    greeting: "Hello! 👋 How can I assist you with your healthcare needs today?",
    
    services: `We offer comprehensive healthcare services:

🏥 **Medical Services:**
- Free medical consultations
- Medicine assistance programs
- Laboratory tests and diagnostics
- Emergency care support
- Mental health counseling

💊 **Support Programs:**
- Financial assistance for treatment
- Health insurance guidance
- Home healthcare services
- Chronic disease management

Would you like more information about any specific service?`,

    medical: `To get medical help:

1️⃣ Fill out the Patient Support form on our website
2️⃣ Select your urgency level (we prioritize critical cases)
3️⃣ Our medical team will contact you within:
   - Critical: Immediate response
   - High: Within 24 hours
   - Medium: 2-3 days
   - Low: Within a week

📞 For emergencies, call: **1-800-HEALTH (24/7)**

Would you like me to help you fill out the form?`,

    volunteer: `Thank you for your interest in volunteering! ❤️

**How to Join:**
1. Fill out the Volunteer Registration form
2. Our team will review your application
3. Complete a background verification
4. Attend orientation and training
5. Start making a difference!

**Volunteer Opportunities:**
- Medical professionals (doctors, nurses)
- Administrative support
- Community outreach
- Fundraising and events
- Patient companionship

Ready to register? I can guide you through the form!`,

    emergency: `🚨 **EMERGENCY PROTOCOL**

For life-threatening emergencies:
📞 **Call Emergency Hotline: 911 or 1-800-HEALTH**

Our 24/7 Emergency Services:
- Ambulance dispatch
- Emergency medical consultation
- Hospital coordination
- Crisis intervention

If this is not an immediate emergency, please describe your situation and I'll help you get the appropriate support.`,

    appointment: `📅 **Appointment Scheduling:**

To schedule an appointment:
1. Fill out the Patient Support form
2. Select "Medical Consultation" as support type
3. Choose your preferred time slot
4. Our team will confirm your appointment

Or call us directly:
📞 **+1 (555) 123-4567**
⏰ **Mon-Fri: 9 AM - 6 PM**
⏰ **Sat: 10 AM - 4 PM**

Would you like to schedule an appointment now?`,

    contact: `📞 **Contact Information:**

**Main Office:**
📧 Email: support@healthcarengo.org
📞 Phone: +1 (555) 123-4567
📍 Address: 123 Health Street, Medical District, NY 10001

**Emergency Hotline:**
📞 1-800-HEALTH (24/7)

**Social Media:**
🔵 Facebook: /HealthCareNGO
🐦 Twitter: @HealthCareNGO
📸 Instagram: @healthcare_ngo

**Office Hours:**
Mon-Fri: 9:00 AM - 6:00 PM
Saturday: 10:00 AM - 4:00 PM
Sunday: Closed (Emergency line available)

How else can I help you?`,

    default: `I'm here to help! I can assist you with:

• 🏥 Information about our medical services
• 📋 Guidance on patient support
• 🤝 Volunteer opportunities
• 📅 Appointment scheduling
• 📞 Contact information
• 🚨 Emergency assistance

Please let me know what you need help with, or try one of the quick reply buttons below!`
};

// Form Handling
let formData = {};

function showSection(section) {
    // Hide all sections
    document.querySelectorAll('.form-section').forEach(s => s.style.display = 'none');
    
    // Show selected section
    if (section === 'patient') {
        document.getElementById('patient-section').style.display = 'block';
    } else if (section === 'volunteer') {
        document.getElementById('volunteer-section').style.display = 'block';
    } else if (section === 'contact') {
        document.getElementById('contact-section').style.display = 'block';
    }
    
    // Scroll to form
    window.scrollTo({ top: 400, behavior: 'smooth' });
}

// Patient Form Submission
document.getElementById('patient-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // Simulate form submission
    showToast('Processing your request...', 'info');
    
    setTimeout(() => {
        // Generate automated response based on urgency
        const urgencyResponses = {
            'critical': 'Your CRITICAL request has been received. Our emergency team will contact you immediately at the provided phone number.',
            'high': 'Your HIGH priority request has been received. Our team will contact you within 24 hours.',
            'medium': 'Your request has been received. Our team will contact you within 2-3 days.',
            'low': 'Your request has been received. Our team will contact you within a week.'
        };
        
        const response = urgencyResponses[data.urgency] || urgencyResponses['low'];
        
        showToast(`✅ Request Submitted Successfully!\n\n${response}\n\nReference ID: HSR-${Date.now().toString().slice(-6)}`, 'success', 8000);
        
        // Store data (in real app, this would go to a database)
        saveFormData('patient', data);
        
        // Reset form
        e.target.reset();
        
        // Generate data summary
        generateDataSummary('patient', data);
    }, 1500);
});

// Volunteer Form Submission
document.getElementById('volunteer-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    showToast('Processing your application...', 'info');
    
    setTimeout(() => {
        showToast(`✅ Application Submitted Successfully!\n\nThank you for volunteering, ${data.name}! We will review your application and contact you within 3-5 business days.\n\nApplication ID: VOL-${Date.now().toString().slice(-6)}`, 'success', 8000);
        
        saveFormData('volunteer', data);
        e.target.reset();
        generateDataSummary('volunteer', data);
    }, 1500);
});

// Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    showToast('Sending your message...', 'info');
    
    setTimeout(() => {
        showToast(`✅ Message Sent Successfully!\n\nThank you for contacting us, ${data.name}. We will respond to your inquiry within 24-48 hours.\n\nTicket ID: CNT-${Date.now().toString().slice(-6)}`, 'success', 8000);
        
        saveFormData('contact', data);
        e.target.reset();
    }, 1500);
});

// Save form data to localStorage (simulating database)
function saveFormData(type, data) {
    const key = `healthcare_${type}_submissions`;
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    existing.push({
        ...data,
        timestamp: new Date().toISOString(),
        id: Date.now()
    });
    localStorage.setItem(key, JSON.stringify(existing));
}

// AI-Powered Data Summary Generator
function generateDataSummary(type, data) {
    console.log('\n=== AI DATA SUMMARY ===');
    console.log(`Type: ${type.toUpperCase()}`);
    console.log(`Timestamp: ${new Date().toLocaleString()}`);
    console.log('\nKey Information:');
    
    if (type === 'patient') {
        console.log(`- Patient: ${data.name}, Age: ${data.age}`);
        console.log(`- Support Type: ${data.supportType}`);
        console.log(`- Urgency Level: ${data.urgency.toUpperCase()}`);
        console.log(`- Condition: ${data.medicalHistory.substring(0, 100)}...`);
        
        // AI Analysis
        const urgencyScore = { critical: 4, high: 3, medium: 2, low: 1 }[data.urgency] || 1;
        console.log('\nAI Analysis:');
        console.log(`- Priority Score: ${urgencyScore}/4`);
        console.log(`- Estimated Response Time: ${getResponseTime(data.urgency)}`);
        console.log(`- Recommended Action: ${getRecommendedAction(data.supportType, data.urgency)}`);
    } else if (type === 'volunteer') {
        console.log(`- Volunteer: ${data.name}, Age: ${data.age}`);
        console.log(`- Profession: ${data.profession}`);
        console.log(`- Availability: ${data.availability}`);
        console.log(`- Skills: ${data.skills.substring(0, 100)}...`);
        
        console.log('\nAI Matching:');
        console.log(`- Skill Match Score: ${Math.floor(Math.random() * 30) + 70}%`);
        console.log(`- Recommended Department: ${getRecommendedDepartment(data.profession, data.skills)}`);
    }
    
    console.log('\n=====================\n');
}

function getResponseTime(urgency) {
    const times = {
        'critical': 'Immediate (0-30 minutes)',
        'high': 'Within 24 hours',
        'medium': '2-3 business days',
        'low': '5-7 business days'
    };
    return times[urgency] || times['low'];
}

function getRecommendedAction(supportType, urgency) {
    if (urgency === 'critical') return 'Alert emergency response team';
    if (supportType === 'emergency-care') return 'Fast-track to emergency services';
    if (supportType === 'mental-health') return 'Assign to counseling team';
    return 'Route to general support queue';
}

function getRecommendedDepartment(profession, skills) {
    if (profession.toLowerCase().includes('doctor') || profession.toLowerCase().includes('nurse')) {
        return 'Medical Services';
    }
    if (skills.toLowerCase().includes('counsel') || skills.toLowerCase().includes('mental')) {
        return 'Mental Health Support';
    }
    if (skills.toLowerCase().includes('admin')) {
        return 'Administrative Operations';
    }
    return 'Community Outreach';
}

// Toast Notification
function showToast(message, type = 'info', duration = 5000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Chatbot Functionality
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatbotWindow = document.getElementById('chatbot-window');
const chatbotClose = document.getElementById('chatbot-close');
const chatbotInput = document.getElementById('chatbot-input-field');
const chatbotSend = document.getElementById('chatbot-send');
const chatbotMessages = document.getElementById('chatbot-messages');

chatbotToggle.addEventListener('click', () => {
    chatbotWindow.style.display = 'flex';
    chatbotToggle.style.display = 'none';
    chatbotInput.focus();
});

chatbotClose.addEventListener('click', () => {
    chatbotWindow.style.display = 'none';
    chatbotToggle.style.display = 'flex';
});

chatbotSend.addEventListener('click', sendMessage);
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Quick replies
document.querySelectorAll('.quick-reply').forEach(button => {
    button.addEventListener('click', () => {
        const message = button.getAttribute('data-message');
        chatbotInput.value = message;
        sendMessage();
    });
});

function sendMessage() {
    const message = chatbotInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    chatbotInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Get AI response
    setTimeout(() => {
        hideTypingIndicator();
        const response = getAIResponse(message);
        addMessage(response, 'bot');
    }, 1000 + Math.random() * 1000);
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');
    
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message bot-message typing-indicator-container';
    indicator.innerHTML = `
        <div class="typing-indicator">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        </div>
    `;
    indicator.id = 'typing-indicator';
    chatbotMessages.appendChild(indicator);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

// AI Response Generator
function getAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for greetings
    if (chatbotKnowledge.greetings.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.greeting;
    }
    
    // Check for services
    if (chatbotKnowledge.services.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.services;
    }
    
    // Check for medical help
    if (chatbotKnowledge.medical.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.medical;
    }
    
    // Check for volunteer
    if (chatbotKnowledge.volunteer.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.volunteer;
    }
    
    // Check for emergency
    if (chatbotKnowledge.emergency.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.emergency;
    }
    
    // Check for appointment
    if (chatbotKnowledge.appointment.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.appointment;
    }
    
    // Check for contact
    if (chatbotKnowledge.contact.some(word => lowerMessage.includes(word))) {
        return chatbotResponses.contact;
    }
    
    // Default response with contextual suggestions
    return chatbotResponses.default;
}

// Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = e.target.getAttribute('href').slice(1);
        
        // Update active state
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        
        // Handle navigation
        if (target === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (target === 'volunteer') {
            showSection('volunteer');
        } else if (target === 'contact') {
            showSection('contact');
        } else if (target === 'services') {
            showSection('patient');
        }
    });
});

// Initialize
console.log('🏥 Healthcare Support App Initialized');
console.log('✅ AI Chatbot Active');
console.log('📊 Data Analytics Ready');
