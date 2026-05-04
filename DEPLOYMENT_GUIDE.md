# How to Deploy Your Website

Your website is a "Static Site" (HTML, CSS, JS), which implies it is very easy to host for free/cheap on high-performance CDNs.

Here are the two easiest methods:

## Option 1: Netlify Drop (Easiest, No Account initially required)

1.  Open [Netlify Drop](https://app.netlify.com/drop).
2.  Open your file explorer to your project folder:
    `/Users/pragashganju/Documents/Google Antigravity - My Projects/pbs-static-site`
3.  **Drag and drop** the entire `pbs-static-site` folder onto the Netlify page.
4.  Netlify will instantly upload and give you a live URL (e.g., `random-name-1234.netlify.app`).
5.  You can then claim the site to change the domain name.

## Option 2: Vercel (Professional Standard)

If you have a GitHub account, this is the best long-term option.

1.  **Initialize Git** (if not already done):
    Open your terminal in the project folder and run:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  **Push to GitHub**: Create a new repository on GitHub and push your code there.
3.  **Deploy on Vercel**:
    - Go to [Vercel.com](https://vercel.com) and sign up/login.
    - Click "Add New Project".
    - Import your GitHub repository.
    - Vercel will detect it's a static site. Click **Deploy**.
    - It will be live at `your-project.vercel.app`.

## Option 3: Vercel CLI (Command Line)

If you have `npm` installed (which you do), you can deploy properly from your terminal:

1.  Open your terminal in the project folder.
2.  Run:
    ```bash
    npx vercel
    ```
3.  Follow the prompts (press Enter for yes/default to all questions).
4.  It will give you a `Production` link instantly.
