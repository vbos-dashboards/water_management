## Adding Your SLC Logo

### Option 1: Save the Logo Image
1. Right-click on the SLC logo image you showed me
2. Select "Save image as..."
3. Save it as `logo.png` in the folder: `c:\Users\jyaruel\water\`
4. Refresh your browser to see your actual logo

### Option 2: Use PowerShell to Copy
If you have the logo file somewhere else on your computer:

1. Open PowerShell
2. Run this command (update the source path):
   ```powershell
   Copy-Item "C:\Path\To\Your\SLC-Logo.png" -Destination "c:\Users\jyaruel\water\logo.png"
   ```

### Current Status
✅ Landing page is live at: file:///c:/Users/jyaruel/water/index.html
✅ SVG fallback logo is displayed (temporary)
⏳ Replace with your PNG logo for perfect branding

### Logo Specifications
- Format: PNG (with transparent background)
- Recommended size: 500x500 pixels or larger
- File name: `logo.png`
- Location: `c:\Users\jyaruel\water\`

Once you add logo.png, it will automatically replace the SVG fallback on all pages:
- Landing page (large display)
- Login page (medium size)
- Dashboard header (small icon)
