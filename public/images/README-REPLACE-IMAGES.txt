How to Replace Placeholder Images & Links
=========================================

1. Media Files (in /public/images/):
   Add your JPG, PNG, or WebP files to the /public/images/ folder using simple filenames,
   for example:
   - profile-photo.jpg         (Recommended 4:5 portrait)
   - personal-logo.png         (Recommended square 1:1 transparent PNG)
   - project-01-ilmbridge.jpg  (Recommended 16:10 website screenshot)
   - project-02-video-01.jpg   (Recommended 16:9 video thumbnail)
   - project-03-video-02.jpg   (Recommended 16:9 video thumbnail)

2. Update Paths & External Links:
   Open src/config/portfolioConfig.ts and update:
   - media.profilePhoto
   - media.personalLogo
   - media.project01Image
   - media.project02Image
   - media.project03Image
   - projects.videoSample01Url (paste your Google Drive video URL)
   - projects.videoSample02Url (paste your Google Drive video URL)
   - contact.email
   - contact.whatsappNumber (include country code, e.g., "+8801XXXXXXXXX")
   - contact.socialLinks (your real Facebook, LinkedIn, GitHub, YouTube URLs)

3. Rebuild / Deploy:
   Push to GitHub and Netlify will deploy automatically.
