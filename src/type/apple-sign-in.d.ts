interface AppleIdAuthInitConfig {
  clientId: string
  scope: string
  redirectURI: string
  usePopup: boolean
}

interface AppleIdAuthSignInResponse {
  authorization: {
    id_token: string
    code: string
  }
  user?: {
    name?: {
      firstName?: string
      lastName?: string
    }
    email?: string
  }
}

interface Window {
  AppleID?: {
    auth: {
      init: (config: AppleIdAuthInitConfig) => void
      signIn: () => Promise<AppleIdAuthSignInResponse>
    }
  }
}
