import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const sourceImage = 'C:/Users/Admin/.gemini/antigravity-ide/brain/879cb4ca-1731-4f9a-b0ca-3efe80808b0c/media__1781623852746.jpg'
const publicDir = path.resolve(__dirname, '../public')

async function updateFavicon() {
  console.log('Generating favicon assets...')
  
  try {
    // Generate 32x32 ICO equivalent (using PNG format for modern browsers, or standard favicon.ico)
    await sharp(sourceImage)
      .resize(32, 32)
      .png()
      .toFile(path.join(publicDir, 'favicon.ico'))
    console.log('-> Generated favicon.ico (32x32)')

    // Generate 192x192 PNG favicon
    await sharp(sourceImage)
      .resize(192, 192)
      .png()
      .toFile(path.join(publicDir, 'favicon.png'))
    console.log('-> Generated favicon.png (192x192)')

    // Generate 180x180 Apple touch icon
    await sharp(sourceImage)
      .resize(180, 180)
      .png()
      .toFile(path.join(publicDir, 'apple-touch-icon.png'))
    console.log('-> Generated apple-touch-icon.png (180x180)')

    console.log('Favicon generation completed successfully!')
  } catch (err) {
    console.error('Error generating favicon assets:', err.message)
  }
}

updateFavicon()
