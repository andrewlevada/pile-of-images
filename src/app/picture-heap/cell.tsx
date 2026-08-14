import { StaticImageData } from "next/image"
import { useEffect, useRef, useState } from "react"
import { Coordinate } from "../types"
import Image from "next/image"

export function Cell({ image, imageSize, showDebug }: { image: StaticImageData; imageSize: number; showDebug?: boolean }) {
    const [position, setPosition] = useState<Coordinate>({ x: 0, y: 0 })
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const cellWidth = ref.current?.clientWidth
        const cellHeight = ref.current?.clientHeight

        if (!cellWidth || !cellHeight) {
            console.error('no cell width or height')
            return
        }

        const randomX = Math.random() * cellWidth
        const randomY = Math.random() * cellHeight

        setPosition({ x: randomX, y: randomY })
    }, [imageSize])

    return (
        <div className="relative w-full h-full" ref={ref}>
            <Image className="absolute max-w-fit max-h-fit" src={image} alt="" style={{
                top: position.y - imageSize / 2,
                left: position.x - imageSize / 2,
                width: imageSize,
                height: imageSize,
                opacity: showDebug ? 0 : 1,
            }} />

            {showDebug && (
                <div className="absolute top-0 left-0 w-full h-full border-[#ff00ff] border z-[999]">
                    <p className="absolute translate-x-[-100%] translate-y-[-100%] text-[#ff00ff]" style={{ top: position.y, left: position.x }}>＋</p>
                </div>
            )}

            {showDebug && (
                <div className="absolute border border-black" style={{
                    top: position.y - imageSize / 2,
                    left: position.x - imageSize / 2,
                    width: imageSize - 16,
                    height: imageSize - 16,
                }}>
                </div>
            )}
        </div>
    )
}