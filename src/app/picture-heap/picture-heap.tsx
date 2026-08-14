import { StaticImageData } from "next/image"
import { getRandomZIndex, solveForBestGridSize } from "./calculations"
import { Cell } from "./cell"
import { useMemo } from "react"

export interface PictureHeapDimensions {
    width: number
    height: number
    imageSize: number
}

export function PictureHeap({
    images,
    dimensions,
    className,
    showDebug = false,
}: {
    images: StaticImageData[]
    dimensions: PictureHeapDimensions
    className?: string
    showDebug?: boolean
}) {
    const { m, n } = solveForBestGridSize(dimensions.width - dimensions.imageSize, dimensions.height - dimensions.imageSize, images.length)
    const gridLength = m * n

    const imagesToShow = useMemo(() => images.slice(0, gridLength), [images, gridLength])

    const zIndexes = useMemo(() => {
        return imagesToShow.map(() => getRandomZIndex(images.length))
    }, [imagesToShow, images.length])

    return (
        <div className={`relative grid ${className ?? ''}`} style={{
            width: dimensions.width,
            height: dimensions.height,
            gridTemplateColumns: `repeat(${m}, 1fr)`,
            gridTemplateRows: `repeat(${n}, 1fr)`,
            padding: `${dimensions.imageSize / 2}px`,
        }}>
            {imagesToShow.map((image, index) => (
                <div key={index} className="relative staggered-appearence" style={{
                    zIndex: zIndexes[index],
                    animationDelay: `${Math.round(zIndexes[index] / 8) * 60 + zIndexes[index] * 3}ms`,
                }}>
                    <Cell image={image} imageSize={dimensions.imageSize} showDebug={showDebug} />
                </div>
            ))}

            {showDebug && (
                <div className="absolute border-2 border-[#ff00ff]" style={{
                    width: dimensions.width - dimensions.imageSize,
                    height: dimensions.height - dimensions.imageSize,
                    top: dimensions.imageSize / 2,
                    left: dimensions.imageSize / 2,
                }}></div>
            )}
        </div>
    )
}
