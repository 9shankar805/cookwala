# Image Assets Management

This folder contains all image assets used throughout the Cookwala application. All images are centrally managed through the `images.ts` file for easy replacement and maintenance.

## Folder Structure

```
assets/
├── images/
│   ├── branding/          # Logo, favicon, brand assets
│   ├── services/          # Home services images (cook, chef, etc.)
│   ├── festivals/         # Festival and event images
│   ├── occasions/         # Special occasion images
│   ├── cuisines/          # Cuisine type images
│   ├── professionals/     # Chef and professional images
│   └── cities/           # City images
└── images.ts             # Central image configuration
```

## How to Replace Images

### Method 1: Update URLs in images.ts (Recommended)
1. Open `src/assets/images.ts`
2. Find the image category you want to update
3. Replace the URL with your new image URL
4. Save the file - changes will reflect immediately

Example:
```typescript
services: {
  cook: "YOUR_NEW_COOK_IMAGE_URL",
  chef: "YOUR_NEW_CHEF_IMAGE_URL",
  // ...
}
```

### Method 2: Add Local Images
1. Place your image files in the appropriate subfolder under `assets/images/`
2. Update the `images.ts` file to reference the local path
3. Import the image if needed

Example:
```typescript
import cookImage from './images/services/cook.jpg';

services: {
  cook: cookImage,
  // ...
}
```

## Image Categories

### Branding
- **logo**: Main Cookwala logo
- **favicon**: Website favicon

### Services
- **cook**: Home cook service image
- **chef**: Professional chef service image
- **bartender**: Bartender service image
- **waiter**: Waiter service image

### Festivals
- **diwali**: Diwali festival image
- **holi**: Holi festival image
- **karvaChauth**: Karva Chauth festival image
- **bhaiDooj**: Bhai Dooj festival image
- And many more...

### Occasions
- **birthdayParty**: Birthday party image
- **houseParty**: House party image
- **anniversary**: Anniversary celebration image
- And more...

### Cuisines
- **northIndian**: North Indian cuisine image
- **southIndian**: South Indian cuisine image
- **chinese**: Chinese cuisine image
- And more...

### Professionals
- **rajeshKumar**: Chef Rajesh Kumar's image
- **priyaSharma**: Chef Priya Sharma's image
- And more...

### Cities
- **delhi**: Delhi city image
- **mumbai**: Mumbai city image
- **bangalore**: Bangalore city image
- And more...

## Image Requirements

### Recommended Dimensions
- **Services**: 128x128px (square)
- **Festivals/Occasions**: 400x200px (2:1 ratio)
- **Cuisines**: 300x300px (square)
- **Professionals**: 200x200px (square)
- **Cities**: 128x128px (square)
- **Logo**: Flexible, maintain aspect ratio

### File Formats
- **Preferred**: WebP, JPEG, PNG
- **Avoid**: GIF (unless animated), BMP, TIFF

### File Size
- Keep images under 500KB for optimal loading
- Use image compression tools if needed

## Helper Functions

The `images.ts` file includes helper functions:

- `getImage(category, name)`: Get image by category and name
- `getFestivalImage(festival)`: Get festival image by festival name

## Usage in Components

```typescript
import { IMAGES, getFestivalImage } from '@/assets/images';

// Direct usage
<img src={IMAGES.services.cook} alt="Cook" />

// Using helper function
<img src={getFestivalImage('Diwali')} alt="Diwali" />
```

## Notes

- All images are currently using Unsplash URLs as placeholders
- Replace with your own images for production use
- Maintain consistent aspect ratios for better UI
- Consider using a CDN for better performance
- Always include appropriate alt text for accessibility