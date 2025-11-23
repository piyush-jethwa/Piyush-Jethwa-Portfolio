# Portfolio Personalization Guide - Piyush Jethwa

## ✅ Completed Updates

Your portfolio has been successfully updated with your personal information. Here's what was changed:

### 1. **Core Configuration** (`config.js`)
- ✅ Developer name: Piyush Jethwa
- ✅ Headline: Aspiring Data Scientist | ML & AI enthusiast
- ✅ Bio: Full professional bio with your background
- ✅ Social links: GitHub (piyush-jethwa), LinkedIn (Piyush-Jethwa)
- ✅ Contact info: Email (piyushjethwa727@gmail.com), Phone (+91 9067176012), Location (Pune, India)
- ✅ All 6 projects added with descriptions and tech stacks
- ✅ Core skills: Python, Machine Learning, Data Analysis, Computer Vision, NLP, TensorFlow, PyTorch, SQL
- ✅ Experience entries: Frontend Developer at SelectSkillSet, Full Stack Developer at Tekisky

### 2. **Hero Section** (`app/(home)/components/HeroSection.jsx`)
- ✅ Updated to display your headline and bio dynamically from config
- ✅ Displays: "Hi, I'm Piyush Jethwa" + "Aspiring Data Scientist | ML & AI enthusiast"

### 3. **Header Component** (`components/Header/index.jsx`)
- ✅ Removed "Devxora" branding
- ✅ Updated GitHub button to link to your GitHub profile
- ✅ Header now displays your name only

### 4. **Projects Section** (`app/(projects)/projects/components/`)
- ✅ Updated SectionTitle.jsx to reflect ML/Data Science focus
- ✅ Enhanced ProjectCard.jsx to display GitHub, Demo, and Paper links
- ✅ All 6 projects configured with proper links and badges

### 5. **Contact Form** (`app/(contact)/contact/components/ContactForm.jsx`)
- ✅ Updated placeholder text to use your name and email

### 6. **Package Configuration** (`package.json`)
- ✅ Project name: piyush-jethwa-portfolio
- ✅ Description updated to reflect your profile

### 7. **Metadata** (`app/layout.js`)
- ✅ Page title: "Piyush Jethwa - Aspiring Data Scientist | ML & AI enthusiast"
- ✅ Meta description updated with your bio
- ✅ Keywords: Data Scientist, Machine Learning, AI, Python, TensorFlow, etc.

### 8. **Documentation** (`README.md`)
- ✅ Title updated to "Piyush Jethwa - Portfolio Website"
- ✅ Description updated for ML/Data Science focus
- ✅ GitHub clone URL updated

## 📋 Final Setup Steps

### Step 1: Add Your Profile Photo
1. Prepare a professional photo (JPG, PNG, or WebP format)
2. Place it at: `public/images/piyush.jpg`
3. The image will be used as your profile picture throughout the site

### Step 2: Update Project Images (Optional)
The following project image placeholders are currently set:
- `/projects/project-1.webp` - Advance Healthcare AI
- `/projects/project-2.webp` - KisanSahayak
- `/projects/project-3.webp` - Netflix Data Analysis
- `/projects/project-4.webp` - Fake News Detector & Healthcare AI-Voice & Vision
- `/projects/project-5.webp` - Vehicle Number Plate Detection

To add custom images:
1. Create WebP images for each project (recommended for performance)
2. Place them in `public/projects/` directory
3. Update the `image` field in `config.js` for each project

### Step 3: Configure EmailJS (Optional)
If you want to enable the contact form email functionality:
1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Update `.env.local` with your credentials:
   ```
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_key
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   ```

### Step 4: Run the Development Server
```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

### Step 5: Build for Production
```bash
npm run build
npm start
```

## 🔗 Your Information Summary

| Field | Value |
|-------|-------|
| **Name** | Piyush Jethwa |
| **Headline** | Aspiring Data Scientist \| ML & AI enthusiast |
| **Email** | piyushjethwa727@gmail.com |
| **Phone** | +91 9067176012 |
| **GitHub** | https://github.com/piyush-jethwa |
| **LinkedIn** | https://www.linkedin.com/in/Piyush-Jethwa |
| **Location** | Pune, India |

## 📝 Projects Configured

1. **Advance Healthcare AI** - React, Node.js, TensorFlow, Docker, AWS
2. **KisanSahayak** - React, React Native, MongoDB, TensorFlow
3. **Netflix Data Analysis** - Pandas, Matplotlib, Seaborn
4. **Fake News Detector** - Python, scikit-learn, NLP
5. **Automatic Vehicle Number Plate Detection** - Python, OpenCV, Tesseract (Published in IJRAR Jan 2025)
6. **Healthcare Using AI-Voice & Vision** - NLP, Speech Recognition, Computer Vision (IJSAT Apr-Jun 2025)

## 🎨 Customization Options

### Change Primary Color
Edit `tailwind.config.js` to modify the primary color (currently teal #0ea5a4):
```javascript
colors: {
  primary: '#0ea5a4', // Change this hex value
}
```

### Add More Projects
Edit `config.js` and add new project objects to the `projects` array:
```javascript
{
    id: 7,
    title: "Your Project Title",
    description: "Project description",
    image: "/projects/project-6.webp",
    technologies: ["Tech1", "Tech2"],
    github: "https://github.com/piyush-jethwa/repo",
    demo: "https://demo-link.com",
    paper: false // or link to paper
}
```

### Update Experience
Edit the `experiences` array in `config.js` to add or modify work experience.

### Update Skills
Edit the `skills` array in `config.js` to add or modify your skills and proficiency levels.

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel will automatically deploy on every push

### Deploy to Netlify
1. Connect your GitHub repository to [Netlify](https://netlify.com)
2. Set build command: `npm run build`
3. Set publish directory: `.next`

## ✨ Features Available

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark theme with smooth animations
- ✅ Project showcase with GitHub and demo links
- ✅ Skills and experience sections
- ✅ Contact form with EmailJS integration
- ✅ SEO optimized with meta tags
- ✅ Fast performance with Next.js optimization

## 📞 Support

For any issues or questions about the portfolio setup, refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)

---

**Last Updated:** November 23, 2025
**Portfolio Owner:** Piyush Jethwa
