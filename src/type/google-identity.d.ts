interface GoogleIdCredentialResponse {
  credential: string
}

interface GoogleIdConfiguration {
  client_id: string
  callback: (response: GoogleIdCredentialResponse) => void
}

interface GoogleIdButtonConfiguration {
  type?: "standard" | "icon"
  theme?: "outline" | "filled_blue" | "filled_black"
  size?: "large" | "medium" | "small"
  shape?: "rectangular" | "pill" | "circle" | "square"
  width?: string
  text?: "signin_with" | "signup_with" | "continue_with" | "signin"
}

interface GoogleAccountsId {
  initialize: (configuration: GoogleIdConfiguration) => void
  renderButton: (parent: HTMLElement, configuration: GoogleIdButtonConfiguration) => void
}

interface Window {
  google?: {
    accounts: {
      id: GoogleAccountsId
    }
  }
}
