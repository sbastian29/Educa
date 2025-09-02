# Educational Agent Frontend

A modern, professional frontend interface for an educational AI agent designed to assist users across multiple academic levels. This React-based application provides an intuitive chat interface for students to interact with an educational assistant powered by Django backend.

## 🎯 Overview

This frontend application serves as the user interface for an educational agent that provides personalized academic assistance across:

- **ESO** (Compulsory Secondary Education)
- **High School** (Bachillerato)
- **Vocational Training** (Professional Formation)
- **University** (Undergraduate Studies)
- **Master's Degrees** (Postgraduate Studies)

## ✨ Features

### User Interface
- **Professional Academic Design**: Clean, accessible interface tailored for educational use
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Educational Level Selection**: Dedicated cards for each academic level
- **Interactive Chat Interface**: Real-time messaging with the educational agent

### Technical Features
- **React + TypeScript**: Modern, type-safe development
- **Tailwind CSS**: Utility-first styling with custom components
- **Vite**: Fast development and optimized builds
- **Django Integration**: Ready-to-connect API service layer
- **Accessibility**: WCAG compliant with proper focus management
- **Session Management**: Persistent chat sessions with history

### Chat Capabilities
- Real-time messaging interface
- Message history and timestamps
- Typing indicators and loading states
- Quick action buttons for common queries
- Educational level context awareness

## 🛠 Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Package Manager**: Bun
- **Backend Integration**: Django REST API (ready for connection)

## 📁 Project Structure

```
educational-agent-frontend/
├── public/                 # Static assets
├── src/
│   ├── components/        # React components
│   │   ├── Header.tsx         # Application header
│   │   ├── EducationLevels.tsx # Level selection interface
│   │   └── ChatInterface.tsx   # Chat UI component
│   ├── services/          # API and business logic
│   │   └── api.ts             # Django integration service
│   ├── App.tsx           # Main application component
│   ├── App.css           # Custom styles
│   ├── index.css         # Global styles and Tailwind imports
│   └── main.tsx          # Application entry point
├── README.md             # Project documentation
├── INSTRUCTIONS.md       # Setup and deployment guide
└── package.json          # Project dependencies
```

## 🔌 Django Backend Integration

The application is designed to integrate seamlessly with a Django backend through a RESTful API. The integration layer (`src/services/api.ts`) provides:

### API Endpoints Expected
```
POST /api/chat/start/          # Start new chat session
POST /api/chat/message/        # Send message to agent
GET  /api/chat/history/{id}/   # Get chat history
POST /api/chat/end/{id}/       # End chat session
GET  /api/education-levels/    # Get available levels
GET  /api/health/              # API health check
```

### Authentication
- Token-based authentication support
- Automatic header management
- Session persistence

### Configuration
```typescript
// Configure API base URL
const api = integrateWithDjango.configure('http://your-django-server:8000/api');

// Set authentication token
integrateWithDjango.setAuthToken('your-jwt-token');
```

## 🎨 Design Philosophy

### Academic-Focused UI/UX
- Professional color scheme emphasizing trust and learning
- Clear visual hierarchy for educational content
- Accessible design following WCAG guidelines
- Responsive layout for various devices and screen sizes

### User Experience
- Intuitive navigation between educational levels
- Streamlined chat interface for efficient communication
- Quick action buttons for common educational queries
- Visual feedback for all user interactions

## 🚀 Performance Features

- **Optimized Bundle**: Tree-shaking and code splitting
- **Fast Loading**: Vite development server and optimized builds
- **Efficient Rendering**: React best practices and memoization
- **Responsive Images**: Optimized asset loading

## 🔐 Security Considerations

- **XSS Protection**: Sanitized user inputs and outputs
- **CSRF Protection**: Ready for Django CSRF token integration
- **Secure Communication**: HTTPS support and secure headers
- **Token Management**: Secure storage and transmission

## 🌐 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Support

Fully responsive design optimized for:
- iOS Safari 14+
- Android Chrome 90+
- Progressive Web App ready

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For questions about integration with your Django backend or customization needs, please refer to the INSTRUCTIONS.md file or contact the development team.

## 🔄 Version History

- **v1.0.0** - Initial release with core functionality
  - Educational level selection
  - Chat interface
  - Django API integration layer
  - Responsive design
  - Accessibility features
