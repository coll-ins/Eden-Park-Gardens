import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryItems } from '../data/site'

const categories = ['All', ...new Set(galleryItems.map((item) => item.category))]

export function Gallery({ limit }: { limit?: number }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const filtered = galleryItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory,
  )
  const visible = limit ? filtered.slice(0, limit) : filtered
  const activeImage = activeIndex === null ? null : visible[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index === null ? 0 : (index + 1) % visible.length))
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index === null ? 0 : (index - 1 + visible.length) % visible.length))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, visible.length])

  return (
    <>
      <div className="gallery-filters" aria-label="Filter gallery">
        {categories.map((category) => (
          <button
            aria-pressed={activeCategory === category}
            className={activeCategory === category ? 'filter-chip active' : 'filter-chip'}
            key={category}
            onClick={() => {
              setActiveIndex(null)
              setActiveCategory(category)
            }}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      <div className={`gallery-grid${limit ? ' gallery-preview' : ''}`}>
        {visible.map((item, index) => (
          <button
            aria-label={`Open ${item.category.toLowerCase()} photograph`}
            className="gallery-item image-frame"
            key={`${item.category}-${item.image.src}`}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <img src={item.image.src} alt={item.image.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {activeImage && activeIndex !== null && (
        <div
          aria-label="Image viewer"
          aria-modal="true"
          className="lightbox"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null)
          }}
          role="dialog"
        >
          <button className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close image viewer" type="button">
            <X size={24} />
          </button>
          <button
            className="lightbox-arrow previous"
            aria-label="Previous image"
            onClick={() => setActiveIndex((activeIndex - 1 + visible.length) % visible.length)}
            type="button"
          >
            <ChevronLeft size={28} />
          </button>
          <img src={activeImage.image.src} alt={activeImage.image.alt} />
          <button
            className="lightbox-arrow next"
            aria-label="Next image"
            onClick={() => setActiveIndex((activeIndex + 1) % visible.length)}
            type="button"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </>
  )
}
