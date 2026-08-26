import { useEffect, useState } from "react"

const loadedScriptSrcs = new Set<string>()

export function useExternalScript(src: string | undefined): boolean {
  const [isLoaded, setIsLoaded] = useState(() => Boolean(src && loadedScriptSrcs.has(src)))

  useEffect(() => {
    if (!src) {
      return
    }

    if (loadedScriptSrcs.has(src)) {
      setIsLoaded(true)
      return
    }

    const script = document.createElement("script")
    script.src = src
    script.async = true
    script.onload = () => {
      loadedScriptSrcs.add(src)
      setIsLoaded(true)
    }
    document.head.appendChild(script)
  }, [src])

  return isLoaded
}
