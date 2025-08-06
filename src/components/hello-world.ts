import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

interface LocationData {
  type: 'location';
  location: string;
  urls: {
    selfUrl: string;
    menuUrl: string;
  };
}

@customElement('hello-world')
export class HelloWorld extends LitElement {
  @property()
  name = 'World';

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
      max-width: 600px;
      margin: 0 auto;
      padding: 40px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    h1 {
      color: #333;
      font-size: 2.5rem;
      margin: 0;
      background: linear-gradient(45deg, #007acc, #0066cc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    p {
      color: #666;
      font-size: 1.2rem;
      margin-top: 20px;
    }

    .api-section {
      margin-top: 30px;
      padding: 20px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      background-color: #f9f9f9;
    }

    .locations-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
      margin-top: 20px;
    }

    .location-card {
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 6px;
      background-color: white;
      text-align: left;
    }

    .location-name {
      font-size: 1.3rem;
      font-weight: bold;
      color: #333;
      margin-bottom: 10px;
    }

    .location-links {
      display: flex;
      gap: 15px;
    }

    .location-link {
      color: #007acc;
      text-decoration: none;
      font-size: 0.9rem;
    }

    .location-link:hover {
      text-decoration: underline;
    }

    .load-button {
      background-color: #007acc;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      margin-top: 20px;
    }

    .load-button:hover {
      background-color: #005a9e;
    }

    .load-button:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .loading {
      color: #666;
      font-style: italic;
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

  render() {
    return html`
      <div class="container">
        <h1>Hello ${this.name}!</h1>
        <p>Welcome to your Lit + TypeScript + Vite application.</p>
        
        <div class="api-section">
          <h2>Restaurant Locations</h2>
          <p>Testing our hypermedia API:</p>
          
          ${this.loading 
            ? html`<div class="loading">Loading locations...</div>`
            : this.locations.length > 0
              ? html`
                <div class="locations-list">
                  ${this.locations.map(location => html`
                    <div class="location-card">
                      <div class="location-name">${location.location}</div>
                      <div class="location-links">
                        <a href="${location.urls.selfUrl}" class="location-link" target="_blank">
                          View Location
                        </a>
                        <a href="${location.urls.menuUrl}" class="location-link" target="_blank">
                          View Menu
                        </a>
                      </div>
                    </div>
                  `)}
                </div>
              `
              : html`<p>No locations available</p>`
          }
          
          <button 
            class="load-button" 
            @click=${this.loadLocations}
            ?disabled=${this.loading}
          >
            ${this.loading ? 'Loading...' : 'Reload Locations'}
          </button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hello-world': HelloWorld;
  }
}
