import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

interface MenuItem {
  name: string;
  description: string;
  price: number;
}

interface MenuData {
  type: 'menu';
  items: MenuItem[];
  urls: {
    selfUrl: string;
    locationUrl: string;
  };
}

@customElement('location-page')
export class LocationPage extends LitElement {
  @property()
  locationName = '';

  @state()
  private menuItems: MenuItem[] = [];

  @state()
  private loading = false;

  @state()
  private error = '';

  static styles = css`
    :host {
      display: block;
      padding: 20px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header {
      text-align: center;
      margin-bottom: 40px;
    }

    .back-button {
      background-color: #007acc;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 6px;
      font-size: 1rem;
      cursor: pointer;
      margin-bottom: 20px;
    }

    .back-button:hover {
      background-color: #005a9e;
    }

    h1 {
      color: #333;
      font-size: 2.5rem;
      margin: 0;
      background: linear-gradient(45deg, #007acc, #0066cc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-transform: capitalize;
    }

    .subtitle {
      color: #666;
      font-size: 1.2rem;
      margin-top: 10px;
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 20px;
      margin-top: 30px;
    }

    .menu-item {
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 8px;
      background-color: #f9f9f9;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .menu-item:hover {
      transform: translateY(-1px);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    }

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 10px;
    }

    .item-name {
      font-size: 1.3rem;
      font-weight: bold;
      color: #333;
      flex: 1;
    }

    .item-price {
      font-size: 1.2rem;
      font-weight: bold;
      color: #007acc;
      margin-left: 15px;
    }

    .item-description {
      color: #666;
      font-size: 1rem;
      line-height: 1.5;
    }

    .loading {
      text-align: center;
      color: #666;
      font-style: italic;
      font-size: 1.1rem;
      padding: 40px;
    }

    .error {
      text-align: center;
      color: #d32f2f;
      font-size: 1.1rem;
      padding: 40px;
    }

    .no-items {
      text-align: center;
      color: #666;
      font-size: 1.1rem;
      padding: 40px;
    }
  `;

  async connectedCallback() {
    super.connectedCallback();
    if (this.locationName) {
      await this.loadMenu();
    }
  }

  private async loadMenu() {
    this.loading = true;
    this.error = '';
    
    try {
      const response = await fetch(`/api/location/${this.locationName.toLowerCase()}/menu`);
      if (response.ok) {
        const menuData: MenuData = await response.json();
        this.menuItems = menuData.items;
      } else {
        this.error = `Failed to load menu for ${this.locationName}`;
        console.error('Failed to load menu:', response.statusText);
      }
    } catch (error) {
      this.error = `Error loading menu: ${error}`;
      console.error('Error loading menu:', error);
    } finally {
      this.loading = false;
    }
  }

  private goBack() {
    window.history.back();
  }

  render() {
    return html`
      <div class="container">
        <button class="back-button" @click=${this.goBack}>← Back to Locations</button>
        
        <div class="header">
          <h1>${this.locationName}</h1>
          <div class="subtitle">Menu</div>
        </div>

        ${this.loading 
          ? html`<div class="loading">Loading menu...</div>`
          : this.error
            ? html`<div class="error">${this.error}</div>`
            : this.menuItems.length > 0
              ? html`
                <div class="menu-grid">
                  ${this.menuItems.map(item => html`
                    <div class="menu-item">
                      <div class="item-header">
                        <div class="item-name">${item.name}</div>
                        <div class="item-price">$${item.price.toFixed(2)}</div>
                      </div>
                      <div class="item-description">${item.description}</div>
                    </div>
                  `)}
                </div>
              `
              : html`<div class="no-items">No menu items available</div>`
        }
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'location-page': LocationPage;
  }
}
