import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

interface LocationData {
  type: 'location';
  location: string;
  urls: {
    selfUrl: string;
    menuUrl: string;
  };
}

@customElement('restaurant-app')
export class RestaurantApp extends LitElement {
  @state()
  private locations: LocationData[] = [];

  @state()
  private loading = false;

  static styles = css`
    :host {
      display: block;
      padding: 20px;
      text-align: center;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    h1 {
      color: #333;
      font-size: 2.5rem;
      margin: 0 0 20px 0;
      background: linear-gradient(45deg, #007acc, #0066cc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .subtitle {
      color: #666;
      font-size: 1.2rem;
      margin-bottom: 40px;
    }

    .locations-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }

    .location-card {
      padding: 25px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background-color: white;
      text-align: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }

    .location-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }

    .location-name {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
      margin-bottom: 20px;
    }

    .location-links {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
    }

    .location-link {
      color: #007acc;
      text-decoration: none;
      font-size: 1rem;
      padding: 8px 16px;
      border: 1px solid #007acc;
      border-radius: 4px;
      transition: all 0.2s ease;
    }

    .location-link:hover {
      background-color: #007acc;
      color: white;
    }

    .loading {
      color: #666;
      font-style: italic;
      font-size: 1.1rem;
      padding: 40px;
    }

    .no-locations {
      color: #666;
      font-size: 1.1rem;
      padding: 40px;
    }
  `;

  async connectedCallback() {
    super.connectedCallback();
    await this.loadLocations();
  }

  private async loadLocations() {
    this.loading = true;
    try {
      const response = await fetch('/api/locations');
      if (response.ok) {
        this.locations = await response.json();
      } else {
        console.error('Failed to load locations:', response.statusText);
      }
    } catch (error) {
      console.error('Error loading locations:', error);
    } finally {
      this.loading = false;
    }
  }

  private navigateToLocation(locationName: string) {
    // Navigate to the location page using URL navigation
    window.location.href = `/location/${locationName}`;
  }

  render() {
    return html`
      <div class="container">
        <h1>Restaurant</h1>
        <div class="subtitle">Locations</div>
        
        ${this.loading 
          ? html`<div class="loading">Loading locations...</div>`
          : this.locations.length > 0
            ? html`
              <div class="locations-grid">
                ${this.locations.map(location => html`
                  <div class="location-card" @click=${() => this.navigateToLocation(location.location.toLowerCase())}>
                    <div class="location-name">${location.location}</div>
                  </div>
                `)}
              </div>
            `
            : html`<div class="no-locations">No locations available at this time</div>`
        }
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'restaurant-app': RestaurantApp;
  }
}
