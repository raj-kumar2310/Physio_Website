import fs from 'fs'
import path from 'path'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const assetsDir = path.resolve(__dirname, '../src/assets')

const allowedExtensions = ['.png', '.jpeg', '.jpg']

async function compress() {
  console.log(`Scanning assets in: ${assetsDir}...`)
  
  if (!fs.existsSync(assetsDir)) {
    console.error('Assets directory not found!')
    return
  }

  const files = fs.readdirSync(assetsDir)
  let processedCount = 0
  let totalSavedBytes = 0

  for (const file of files) {
    const ext = path.extname(file).toLowerCase()
    if (!allowedExtensions.includes(ext)) {
      continue
    }

    const inputPath = path.join(assetsDir, file)
    const outputName = `${path.basename(file, ext)}.webp`
    const outputPath = path.join(assetsDir, outputName)

    try {
      const stats = fs.statSync(inputPath)
      const originalSize = stats.size

      console.log(`Processing: ${file} (${(originalSize / 1024).toFixed(1)} KB)...`)

      // Compress and convert to webp
      await sharp(inputPath)
        .webp({ quality: 80 })
        .toFile(outputPath)

      const outputStats = fs.statSync(outputPath)
      const compressedSize = outputStats.size
      const saved = originalSize - compressedSize
      totalSavedBytes += saved
      processedCount++

      console.log(`-> Saved as: ${outputName} (${(compressedSize / 1024).toFixed(1)} KB) - Saved ${(saved / 1024).toFixed(1)} KB (${((saved / originalSize) * 100).toFixed(0)}%)`)

      // Delete the original file
      fs.unlinkSync(inputPath)
      console.log(`-> Deleted original: ${file}`)
    } catch (err) {
      console.error(`Error processing ${file}:`, err.message)
    }
  }

  console.log('\n--- Compression Summary ---')
  console.log(`Processed: ${processedCount} images.`)
  console.log(`Total Saved Space: ${(totalSavedBytes / (1024 * 1024)).toFixed(2)} MB`)
}

compress()
