export function imageSrcSet(image, widths = [480, 800, 1200]) {
  if (!image?.src?.startsWith('http')) return undefined

  return widths
    .map((width) => {
      const source = /([?&])w=\d+/.test(image.src)
        ? image.src.replace(/([?&])w=\d+/, `$1w=${width}`)
        : `${image.src}${image.src.includes('?') ? '&' : '?'}w=${width}`
      return `${source} ${width}w`
    })
    .join(', ')
}
