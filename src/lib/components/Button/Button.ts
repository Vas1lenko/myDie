const buttonStyles = `
  .button {
    font-family: inherit;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    border-radius: 8px;
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .button--primary {
    background-color: #007aff;
    color: #fff;
    border: 2px solid #007aff;
    padding: 10px 20px;
  }
  .button--primary:hover,
  .button--primary:active {
    background-color: #0065d9;
    border-color: #0065d9;
  }
  .button--primary:focus {
    background-color: transparent;
    color: #000;
    border: 2px solid #000;
  }
  .button--primary:disabled {
    background-color: #e8e4da;
    color: #a7a7a7;
    border: none;
    cursor: not-allowed;
  }

  .button--secondary {
    background-color: #fff;
    color: #007aff;
    border: 2px solid #007aff;
    padding: 10px 20px;
  }
  .button--secondary:hover,
  .button--secondary:active {
    border-color: #0065d9;
    color: #0065d9;
  }
  .button--secondary:focus {
    border-color: #000;
    color: #000;
  }
  .button--secondary:disabled {
    border: none;
    background-color: #e8e4da;
    color: #a7a7a7;
  }

  .button--icon {
    background-color: #fff;
    border: 2px solid #007aff;
    padding: 6px;
    width: 44px;
    height: 44px;
  }
  .button--icon:hover,
  .button--icon:active {
    border-color: #0065d9;
  }
  .button--icon:focus {
    border-color: #000;
  }
  .button--icon:disabled {
    border: none;
    background-color: #e8e4da;
    opacity: 0.6;
  }

  .button--icon img {
    width: 20px;
    height: 20px;
  }
`



export default class ButtonComponent extends HTMLButtonElement {
  constructor() {
    super()
    this.addStylesheet()
    this.classList.add("button")
  }

  addStylesheet() {
    if (document.head.querySelector('#button-component-styles')) {
      return
    }

    const buttonStylesElement = document.createElement("style")
    buttonStylesElement.textContent = buttonStyles
    buttonStylesElement.setAttribute("id", "button-component-styles")

    document.head.appendChild(buttonStylesElement)
  }
}

customElements.define("button-component", ButtonComponent, { extends: "button" })
