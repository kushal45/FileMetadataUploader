# EXIF Data Testing Guide

This guide explains how to test EXIF metadata extraction from image files.

## What is EXIF Data?

EXIF (Exchangeable Image File Format) is metadata embedded in image files, typically by cameras and smartphones. It contains information such as:

- **Camera Settings**: ISO, aperture (f-number), shutter speed, focal length
- **Camera Information**: Make, model, lens model
- **Date & Time**: When the photo was taken
- **GPS Location**: Latitude and longitude (if location services were enabled)
- **Image Properties**: Width, height, orientation
- **Other Details**: Flash settings, white balance, etc.

## Which Image Formats Support EXIF?

✅ **Supported Formats:**
- **JPEG/JPG** - Most common, full EXIF support
- **TIFF** - Full EXIF support
- **RAW formats** (CR2, NEF, ARW, etc.) - Full EXIF support

❌ **Limited or No EXIF Support:**
- **PNG** - Very limited EXIF support
- **GIF** - No EXIF support
- **WebP** - Limited support
- **BMP** - No EXIF support

## What Types of Images to Test With?

### 1. **Smartphone Photos** (Best for Testing) ✅
**Recommended!** Photos taken with smartphones typically have rich EXIF data including:
- Camera make/model (e.g., Apple iPhone 14 Pro)
- Date and time
- GPS coordinates (if location was enabled)
- Camera settings (ISO, aperture, etc.)

**How to get them:**
- Take a photo with your phone
- Transfer it to your computer via AirDrop, USB, or email
- **Important**: Email and some messaging apps might strip EXIF data!

### 2. **Digital Camera Photos** ✅
Photos from DSLRs or mirrorless cameras contain extensive EXIF data:
- Camera and lens information
- Detailed shooting parameters
- Usually NO GPS data (unless camera has GPS)

### 3. **Downloaded Photos from the Internet** ⚠️
**Caution**: Many websites strip EXIF data for privacy/security reasons:
- Social media platforms (Instagram, Facebook, Twitter) - Strip most/all EXIF
- Stock photo sites - May strip or modify EXIF
- Image hosting sites - Varies by platform

### 4. **Sample EXIF Images Online** ✅
Free test images with EXIF data:
- **Flickr** - Some photos retain EXIF data
- **Unsplash** - Original downloads sometimes have EXIF
- **GitHub EXIF Sample Repos** - Search for "EXIF sample images"

## Testing Steps

### Step 1: Find or Create Test Images

#### Option A: Use Your Smartphone
1. Take a new photo with your phone
2. **Enable location services** (Settings → Camera → Location) for GPS data
3. Transfer to computer (use AirDrop or USB, NOT email/messaging)

#### Option B: Download Sample Images
Visit these resources:
- [EXIF Sample Repository](https://github.com/ianare/exif-samples)
- Search Google for "EXIF sample images"
- Use photos from your digital camera

### Step 2: Verify Image Has EXIF Data (Before Upload)

Before testing, verify your test image actually has EXIF data:

**On macOS:**
1. Right-click image → Get Info
2. Check "More Info" section for camera details

**On Windows:**
1. Right-click image → Properties → Details
2. Look for Camera Info and GPS data

**Command Line (macOS/Linux):**
```bash
# Install exiftool if not already installed
brew install exiftool  # macOS
# or
sudo apt-get install exiftool  # Linux

# View EXIF data
exiftool your-image.jpg
```

### Step 3: Upload to Your Application

1. Start your backend and frontend servers
2. Navigate to `http://localhost:5173` (or your frontend URL)
3. Upload your test image
4. Wait for processing to complete

### Step 4: Verify EXIF Extraction

#### Method 1: Check the UI
1. Click on the uploaded file in the file list
2. Look for the "EXIF Data" section in the analysis report
3. Verify fields like:
   - Camera Make & Model
   - Date & Time
   - GPS Coordinates (if available)
   - Camera Settings (ISO, aperture, etc.)

#### Method 2: Check Database Directly
```bash
# Connect to PostgreSQL
docker exec -it file_analysis_db psql -U postgres -d file_analysis

# Query the analysis report
SELECT 
  "originalName", 
  "analysisReport"->'exifData' as exif_data 
FROM file_analysis 
WHERE "mimeType" LIKE 'image/%' 
ORDER BY "uploadedAt" DESC 
LIMIT 1;
```

#### Method 3: Check Backend Logs
Look for these log messages in your backend console:
```
[ExifExtractorService] Extracting EXIF data from: uploads/file-xxx.jpg
[ExifExtractorService] EXIF extraction successful: X fields found
```

## Expected EXIF Fields

Your backend extracts these fields:

| Field | Description | Example |
|-------|-------------|---------|
| `make` | Camera manufacturer | "Apple", "Canon", "Sony" |
| `model` | Camera model | "iPhone 14 Pro", "EOS R5" |
| `dateTime` | Photo timestamp | "2024-03-15 14:30:00" |
| `latitude` | GPS latitude | 37.7749 |
| `longitude` | GPS longitude | -122.4194 |
| `iso` | ISO sensitivity | 100, 400, 1600 |
| `fNumber` | Aperture | 2.8, 5.6, 11 |
| `exposureTime` | Shutter speed | "1/125", "1/1000" |
| `focalLength` | Lens focal length | 24, 50, 200 (mm) |
| `lensModel` | Lens name | "50mm f/1.8" |
| `flash` | Flash status | true/false |
| `whiteBalance` | WB setting | "Auto", "Daylight" |
| `imageWidth` | Width in pixels | 4032 |
| `imageHeight` | Height in pixels | 3024 |

## Troubleshooting

### Problem: "No EXIF data found in image"
**Solutions:**
- ✅ Use JPEG images (best EXIF support)
- ✅ Use original photos from camera/phone
- ❌ Avoid screenshots (no EXIF)
- ❌ Avoid images from social media (EXIF stripped)
- ❌ Avoid edited images (may lose EXIF)

### Problem: Some EXIF fields are missing
**Reasons:**
- Not all cameras record all fields
- Smartphone photos may lack professional camera settings
- Point-and-shoot cameras may have less data than DSLRs
- Some fields are optional (e.g., GPS is often disabled)

### Problem: GPS coordinates are missing
**Solutions:**
- Enable location services on your camera/phone
- Use a photo you know was taken with location enabled
- Camera photos typically don't have GPS (unless camera has GPS module)

## Quick Test Image Generator

If you need a test image with guaranteed EXIF data, you can:

1. **Take a photo with your iPhone/Android** with location enabled
2. **Or download from**: [EXIF Sample Images](https://github.com/ianare/exif-samples/tree/master/jpg)

## Testing Checklist

- [ ] Found/created test image with EXIF data
- [ ] Verified EXIF data exists (using tool above)
- [ ] Uploaded image to application
- [ ] Wait for "COMPLETED" status
- [ ] Opened file details modal
- [ ] Verified EXIF section appears
- [ ] Checked that extracted values match original
- [ ] Tested with multiple image types (phone, camera, etc.)
- [ ] Tested image without EXIF (should gracefully show "N/A")

## Sample curl Command for API Testing

You can also test via direct API call:

```bash
# Upload an image file
curl -X POST http://localhost:3001/upload \
  -F "file=@/path/to/your/test-image.jpg"

# Note the returned file ID, then check analysis
curl http://localhost:3001/analysis/{file-id}
```

## Best Test Images to Use

**Tier 1 - Best for Testing:**
1. Recent iPhone/Android photo (with location enabled)
2. Recent DSLR/mirrorless camera photo

**Tier 2 - Good for Testing:**
3. Photos from GitHub EXIF sample repo
4. Original photos from digital cameras

**Tier 3 - Limited Data:**
5. Older smartphone photos
6. Basic point-and-shoot camera photos

**Not Suitable for Testing:**
❌ Screenshots
❌ Social media downloads
❌ Images created in Photoshop/design tools
❌ PNG/GIF files
