const API_BASE_URL = '/api';

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // GET requests
  async getPeople() {
    return this.request('/people');
  }

  async getArtists() {
    return this.request('/artists');
  }

  async getGalleries() {
    return this.request('/galleries');
  }

  async getEvents() {
    return this.request('/events');
  }

  async getFriends() {
    return this.request('/friends');
  }

  async getComments() {
    return this.request('/comments');
  }

  async getPerson(id) {
    return this.request(`/people/${id}`);
  }

  async getArtist(id) {
    return this.request(`/artists/${id}`);
  }

  async getGallery(id) {
    return this.request(`/galleries/${id}`);
  }

  async getEvent(id) {
    return this.request(`/events/${id}`);
  }

  // POST requests
  async createPerson(data) {
    return this.request('/people', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createArtist(data) {
    return this.request('/artists', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createGallery(data) {
    return this.request('/galleries', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createEvent(data) {
    return this.request('/events', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createFriend(data) {
    return this.request('/friends', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async createComment(data) {
    return this.request('/comments', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT requests
  async updatePerson(id, data) {
    return this.request(`/people/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async updateArtist(id, data) {
    return this.request(`/artists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async updateGallery(id, data) {
    return this.request(`/galleries/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async updateEvent(id, data) {
    return this.request(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE requests
  async deletePerson(id) {
    return this.request(`/people/${id}`, {
      method: 'DELETE',
    });
  }

  async deleteArtist(id) {
    return this.request(`/artists/${id}`, {
      method: 'DELETE',
    });
  }

  async deleteGallery(id) {
    return this.request(`/galleries/${id}`, {
      method: 'DELETE',
    });
  }

  async deleteEvent(id) {
    return this.request(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  async deleteFriend(id) {
    return this.request(`/friends/${id}`, {
      method: 'DELETE',
    });
  }

  async deleteComment(id) {
    return this.request(`/comments/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async healthCheck() {
    return this.request('/health');
  }
}

const api = new ApiClient();
export default api;