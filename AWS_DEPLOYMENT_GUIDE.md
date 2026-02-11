# 🚀 AWS S3 Upload Guide (Simplified)

I understand that uploading files manually can be difficult. Here is the **easiest and most optimized** way to get your website live.

## Important Rule
**ONLY UPLOADING THE `out` FOLDER**: 
When you run `npm run build`, Next.js creates a folder called `out`. **Do not upload anything else** (like `node_modules`, `src`, or `public`). Only the files *inside* the `out` folder go to S3.

---

## Method 1: The "Easy Way" (AWS CLI)
This is the fastest method. It "synces" your files to S3 in seconds with one command.

1. **Install AWS CLI**: [Download and Install Here](https://aws.amazon.com/cli/)
2. **Configure**: Open your terminal and run `aws configure` (Enter your Access Key, Secret Key, and Region).
3. **Deploy**: In your project folder, run this one command:
   ```bash
   npm run build && aws s3 sync out/ s3://YOUR-BUCKET-NAME-HERE --delete
   ```
   *This command builds your project and sends everything to S3 automatically!*

---

## Method 2: S3 Console (Optimization)
If you prefer the web console, follow these tips to make it easier:

1. **Delete everything** inside your S3 bucket first.
2. Run `npm run build` in your project.
3. Open the **`out`** folder in your computer's file explorer.
4. **Drag and Drop**: Select everything *inside* the `out` folder and drag it into the S3 bucket upload area.
5. **Optimization Added**: I have enabled `trailingSlash: true`. This means your URLs like `/about/` will work perfectly on S3 without complex settings!

---

## Final Quick Checklist
- [ ] You are only uploading the contents of the **`out`** folder.
- [ ] Your bucket has "Static Website Hosting" enabled.
- [ ] Your bucket has the "Public Read" policy applied (see [previous logic](file:///d:/Sri Ayyanar Website/AWS_DEPLOYMENT_GUIDE.md)).

> [!TIP]
> Use **Method 1 (AWS CLI)** if you find the console slow. It handles all folders and sub-folders perfectly without you having to click anything!
