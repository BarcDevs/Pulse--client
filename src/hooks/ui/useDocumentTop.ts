import {
    useEffect,
    useRef,
    useState
} from 'react'

// How far below the top of the page an element starts, whatever header or banner is above it
export const useDocumentTop = <T extends HTMLElement>() => {
    const ref = useRef<T>(null)
    const [top, setTop] = useState<number | null>(null)

    useEffect(() => {
        const measure = () => {
            if (ref.current)
                setTop(ref.current.getBoundingClientRect().top + window.scrollY)
        }
        // Anything appearing above, or a header that wraps, changes the page's size
        const observer = new ResizeObserver(measure)

        observer.observe(document.body)
        measure()

        return () => observer.disconnect()
    }, [])

    return {
        ref,
        top
    }
}
