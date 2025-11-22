/**
 * API Client Service for Frontend
 * Handles all communication with the backend API
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP Error: ${response.status}`);
      }

      return data as ApiResponse<T>;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Faculty Methods
  async createFaculty(data: any) {
    return this.request('/resources/faculty', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllFaculty() {
    return this.request('/resources/faculty');
  }

  async getFacultyById(id: string) {
    return this.request(`/resources/faculty/${id}`);
  }

  async updateFaculty(id: string, data: any) {
    return this.request(`/resources/faculty/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteFaculty(id: string) {
    return this.request(`/resources/faculty/${id}`, {
      method: 'DELETE',
    });
  }

  // Subject Methods
  async createSubject(data: any) {
    return this.request('/resources/subject', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllSubjects() {
    return this.request('/resources/subject');
  }

  async getSubjectById(id: string) {
    return this.request(`/resources/subject/${id}`);
  }

  async updateSubject(id: string, data: any) {
    return this.request(`/resources/subject/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteSubject(id: string) {
    return this.request(`/resources/subject/${id}`, {
      method: 'DELETE',
    });
  }

  // Classroom Methods
  async createClassroom(data: any) {
    return this.request('/resources/classroom', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllClassrooms() {
    return this.request('/resources/classroom');
  }

  async getClassroomById(id: string) {
    return this.request(`/resources/classroom/${id}`);
  }

  async updateClassroom(id: string, data: any) {
    return this.request(`/resources/classroom/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteClassroom(id: string) {
    return this.request(`/resources/classroom/${id}`, {
      method: 'DELETE',
    });
  }

  // Section Methods
  async createSection(data: any) {
    return this.request('/resources/section', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllSections() {
    return this.request('/resources/section');
  }

  async getSectionById(id: string) {
    return this.request(`/resources/section/${id}`);
  }

  async updateSection(id: string, data: any) {
    return this.request(`/resources/section/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteSection(id: string) {
    return this.request(`/resources/section/${id}`, {
      method: 'DELETE',
    });
  }

  // Timetable Methods
  async createTimetable(data: any) {
    return this.request('/timetable', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getAllTimetables() {
    return this.request('/timetable');
  }

  async getTimetableById(id: string) {
    return this.request(`/timetable/${id}`);
  }

  async updateTimetable(id: string, data: any) {
    return this.request(`/timetable/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteTimetable(id: string) {
    return this.request(`/timetable/${id}`, {
      method: 'DELETE',
    });
  }

  async publishTimetable(id: string) {
    return this.request(`/timetable/${id}/publish`, {
      method: 'PATCH',
    });
  }

  async addScheduleEntry(timetableId: string, entry: any) {
    return this.request(`/timetable/${timetableId}/entries`, {
      method: 'POST',
      body: JSON.stringify(entry),
    });
  }

  async removeScheduleEntry(timetableId: string, entryId: string) {
    return this.request(`/timetable/${timetableId}/entries/${entryId}`, {
      method: 'DELETE',
    });
  }

  async detectConflicts(timetableId: string) {
    return this.request(`/timetable/${timetableId}/detect-conflicts`, {
      method: 'POST',
    });
  }

  // Conflict Methods
  async getAllConflicts() {
    return this.request('/conflicts');
  }

  async getConflictsByTimetable(timetableId: string) {
    return this.request(`/conflicts/timetable/${timetableId}`);
  }

  async getConflictById(id: string) {
    return this.request(`/conflicts/${id}`);
  }

  async resolveConflict(id: string, resolution: string) {
    return this.request(`/conflicts/${id}/resolve`, {
      method: 'PATCH',
      body: JSON.stringify({ resolution }),
    });
  }

  async deleteConflict(id: string) {
    return this.request(`/conflicts/${id}`, {
      method: 'DELETE',
    });
  }

  // Health Check
  async healthCheck() {
    return this.request('/health');
  }
}

export const apiClient = new ApiClient();
