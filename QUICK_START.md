# Quick Start Guide - Piyush Jethwa Portfolio

## 🚀 Get Started in 3 Steps

### Step 1: Add Your Profile Photo
```
1. Prepare a professional photo (JPG, PNG, or WebP)
2. Save as: public/images/piyush.jpg
3. Recommended size: 400x400px
```

### Step 2: Run Locally
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# Visit: http://localhost:3000
```

### Step 3: Deploy
```bash
# Build for production
npm run build

# Option A: Deploy to Vercel (Recommended)
# 1. Push to GitHub
# 2. Connect repo to Vercel
# 3. Auto-deploys on every push

# Option B: Deploy to Netlify
# 1. Connect GitHub repo to Netlify
# 2. Build command: npm run build
# 3. Publish directory: .next
```

## 📝 Your Information

| Item | Value |
|------|-------|
| Name | Piyush Jethwa |
| Email | piyushjethwa727@gmail.com |
| Phone | +91 9067176012 |
| GitHub | https://github.com/piyush-jethwa |
| LinkedIn | https://www.linkedin.com/in/Piyush-Jethwa |

## 🎨 Customize

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0ea5a4', // Change this hex
}
```

### Add More Projects
Edit `config.js` and add to `projects` array:
```javascript
{
    id: 7,
    title: "Project Name",
    description: "Description",
    image: "/projects/project-6.webp",
    technologies: ["Tech1", "Tech2"],
    github: "https://github.com/piyush-jethwa/repo",
    demo: "#",
    paper: false
}
```

### Update Skills
Edit `config.js` `skills` array to add/modify skills.

## 📂 Important Files

| File | Purpose |
|------|---------|
| `config.js` | All your personal data |
| `package.json` | Project metadata |
| `app/layout.js` | SEO meta tags |
| `public/images/piyush.jpg` | Your profile photo |
| `.env.local` | EmailJS credentials |

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Vercel Deploy](https://vercel.com)
- [Netlify Deploy](https://netlify.com)

## ✅ What's Already Done

- ✅ All your personal info configured
- ✅ 6 projects set up with details
- ✅ Skills and experience added
- ✅ Contact info configured
- ✅ Header updated
- ✅ Meta tags set
- ✅ Contact form ready

## 📞 Need Help?

1. Check `PERSONALIZATION_GUIDE.md` for detailed setup
2. Check `CHANGES_SUMMARY.md` for what was updated
3. Review `config.js` for all configurable data

---

**Ready to go!** Just add your photo and run `npm run dev` 🎉
