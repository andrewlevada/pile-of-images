"use client"

import { useEffect, useState } from "react"
import { PictureHeap, PictureHeapDimensions } from "./picture-heap/picture-heap"
import { getPicturesInRandomOrder } from "./consts"

export default function Home() {
    const padding = 8 // px

    const [images] = useState(() => getPicturesInRandomOrder())

    const [dimensions, setDimensions] = useState<PictureHeapDimensions>({
        width: 0,
        height: 0,
        imageSize: 0,
    })

    const [showDebug, setShowDebug] = useState(false)

    useEffect(() => {
        const updateDimensions = () => {
            const screenWidth = window.innerWidth
            const screenHeight = window.innerHeight

            setDimensions({
                width: screenWidth - padding * 2,
                height: screenHeight - padding * 2,
                imageSize: 400,
            })
        }

        updateDimensions() // Set initial dimensions
        window.addEventListener('resize', updateDimensions) // Update dimensions on resize

        return () => {
            window.removeEventListener('resize', updateDimensions) // Cleanup listener on unmount
        }
    }, [])

    return (
        <div className="block w-screen h-screen bg-[#DBDBDB] text-[#ffff00]" style={{
            padding: `${padding}px`,
        }}>
            <PictureHeap images={images} dimensions={dimensions} className="w-full h-full" showDebug={showDebug} />

            <a className="absolute top-4 left-4 z-[999] mix-blend-difference" href="https://adrw.page"><p>← home</p></a>
            <p className="absolute bottom-4 left-4 z-[999] mix-blend-difference">refresh the page to shuffle pictures</p>
            <div className="absolute top-4 right-4 z-[999] w-8 h-8 flex items-center justify-center"
                onMouseOver={() => setShowDebug(true)}
                onMouseOut={() => setShowDebug(false)}>
                <p className="cursor-default">👁️</p>
            </div>
        </div>
    )
}
