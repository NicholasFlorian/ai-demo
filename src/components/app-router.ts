import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import './restaurant-app.js';
import './location-page.js';

@customElement('app-router')
export class AppRouter extends LitElement {
  @state()
  private currentRoute = '';

  @state()
  private locationName = '';

  static styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background-color: #f5f5f5;
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    this.handleRoute();
    
    // Listen for navigation events
    window.addEventListener('popstate', () => this.handleRoute());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('popstate', () => this.handleRoute());
  }

  private handleRoute() {
    const path = window.location.pathname;
    
    if (path === '/' || path === '/index.html') {
      this.currentRoute = 'home';
    } else if (path.startsWith('/location/')) {
      this.currentRoute = 'location';
      this.locationName = path.split('/')[2] || '';
    } else {
      this.currentRoute = 'not-found';
    }
  }

  render() {
    switch (this.currentRoute) {
      case 'home':
        return html`<restaurant-app></restaurant-app>`;
      case 'location':
        return html`<location-page locationName="${this.locationName}"></location-page>`;
      case 'not-found':
        return html`
          <div style="text-align: center; padding: 40px;">
            <h1>Page Not Found</h1>
            <p>The page you're looking for doesn't exist.</p>
            <button @click=${() => window.location.href = '/'}>Go Home</button>
          </div>
        `;
      default:
        return html`<restaurant-app></restaurant-app>`;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-router': AppRouter;
  }
}
