// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

// Types for API communication
export interface ChatMessage {
  content: string;
  education_level: string;
  session_id?: string;
}

export interface ChatResponse {
  response: string;
  session_id: string;
  confidence: number;
  sources?: string[];
}

export interface EducationLevel {
  id: string;
  name: string;
  description: string;
  available: boolean;
}

export interface SessionInfo {
  session_id: string;
  education_level: string;
  created_at: string;
  message_count: number;
}

// API Service Class
class EducationalAgentAPI {
  private baseURL: string;
  private sessionId: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  // Set authentication headers (if needed)
  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Add authentication token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  // Handle API errors
  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Network error' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  // Start a new chat session
  async startSession(educationLevel: string): Promise<SessionInfo> {
    const response = await fetch(`${this.baseURL}/chat/start/`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        education_level: educationLevel,
      }),
    });

    const sessionInfo = await this.handleResponse<SessionInfo>(response);
    this.sessionId = sessionInfo.session_id;
    return sessionInfo;
  }

  // Send a message to the educational agent
  async sendMessage(message: string, educationLevel: string): Promise<ChatResponse> {
    if (!this.sessionId) {
      await this.startSession(educationLevel);
    }

    const response = await fetch(`${this.baseURL}/chat/message/`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({
        content: message,
        education_level: educationLevel,
        session_id: this.sessionId,
      }),
    });

    return this.handleResponse<ChatResponse>(response);
  }

  // Get available education levels
  async getEducationLevels(): Promise<EducationLevel[]> {
    const response = await fetch(`${this.baseURL}/education-levels/`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<EducationLevel[]>(response);
  }

  // Get chat history for current session
  async getChatHistory(): Promise<ChatMessage[]> {
    if (!this.sessionId) {
      return [];
    }

    const response = await fetch(`${this.baseURL}/chat/history/${this.sessionId}/`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<ChatMessage[]>(response);
  }

  // End current session
  async endSession(): Promise<void> {
    if (!this.sessionId) {
      return;
    }

    await fetch(`${this.baseURL}/chat/end/${this.sessionId}/`, {
      method: 'POST',
      headers: this.getHeaders(),
    });

    this.sessionId = null;
  }

  // Get session information
  getSessionId(): string | null {
    return this.sessionId;
  }

  // Health check
  async healthCheck(): Promise<{ status: string; version: string }> {
    const response = await fetch(`${this.baseURL}/health/`, {
      method: 'GET',
      headers: this.getHeaders(),
    });

    return this.handleResponse<{ status: string; version: string }>(response);
  }
}

// Create and export API instance
export const apiService = new EducationalAgentAPI();

// Utility functions for integration
export const integrateWithDjango = {
  // Configure API base URL (call this when app starts)
  configure: (baseURL: string) => {
    return new EducationalAgentAPI(baseURL);
  },

  // Set authentication token
  setAuthToken: (token: string) => {
    localStorage.setItem('auth_token', token);
  },

  // Clear authentication token
  clearAuthToken: () => {
    localStorage.removeItem('auth_token');
  },

  // Check if API is available
  checkConnection: async (): Promise<boolean> => {
    try {
      await apiService.healthCheck();
      return true;
    } catch {
      return false;
    }
  },
};

// Mock responses for development (remove in production)
export const mockApiService = {
  async sendMessage(message: string, educationLevel: string): Promise<ChatResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    return {
      response: `This is a mock response for "${message}" in ${educationLevel}. In production, this would be handled by your Django educational agent backend.`,
      session_id: `mock-session-${Date.now()}`,
      confidence: 0.85 + Math.random() * 0.15,
      sources: ['Educational Database', 'Curriculum Guidelines', 'Academic Resources']
    };
  },

  async getEducationLevels(): Promise<EducationLevel[]> {
    return [
      { id: 'eso', name: 'ESO', description: 'Compulsory Secondary Education', available: true },
      { id: 'high-school', name: 'High School', description: 'Bachillerato', available: true },
      { id: 'vocational', name: 'Vocational Training', description: 'Professional Formation', available: true },
      { id: 'university', name: 'University', description: 'Undergraduate Studies', available: true },
      { id: 'masters', name: "Master's Degrees", description: 'Postgraduate Studies', available: true },
    ];
  }
};

export default apiService;
