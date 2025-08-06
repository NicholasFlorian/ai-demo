import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('hello-world')
export class HelloWorld extends LitElement {
  @property()
  name = 'World';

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
  `;

  render() {
    return html`
      <div class="container">
        <h1>Hello ${this.name}!</h1>
        <p>Welcome to your Lit + TypeScript + Vite application.</p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'hello-world': HelloWorld;
  }
}
