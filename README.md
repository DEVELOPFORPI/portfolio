# Portfolio

A clean, professional portfolio website to showcase my projects and skills.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Projects Showcase**: Grid layout displaying project cards with descriptions and tech stack tags
- **About Section**: Personal introduction and professional summary
- **Contact Section**: Easy-to-find contact information and social links
- **Modern UI**: Clean, professional design with smooth animations and transitions

## Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/DEVELOPFORPI/portfolio.git
   cd portfolio
   ```

2. Open `index.html` in your web browser to view the portfolio locally.

## Deployment

### GitHub Pages

1. Go to your repository Settings
2. Navigate to "Pages" in the left sidebar
3. Under "Source", select the branch you want to deploy (e.g., `main`)
4. Click "Save"
5. Your portfolio will be available at `https://DEVELOPFORPI.github.io/portfolio/`

### Other Hosting Options

This is a static website that can be deployed to any web hosting service:
- **Netlify**: Drag and drop the folder or connect your GitHub repository
- **Vercel**: Import the repository and deploy
- **AWS S3**: Upload files to an S3 bucket configured for static website hosting

## Customization

### Update Personal Information

1. **Edit `index.html`**:
   - Update the "About Me" section with your personal introduction
   - Modify project cards with your actual projects
   - Update contact links with your email, GitHub, and LinkedIn profiles

2. **Customize Colors** in `styles.css`:
   ```css
   :root {
       --primary-color: #2563eb;  /* Change to your preferred color */
       --secondary-color: #1e40af;
   }
   ```

3. **Add More Projects**:
   - Copy a project card div in the projects section
   - Update the title, description, and tags
   - Add relevant project links

## Project Structure

```
portfolio/
├── index.html      # Main HTML file with portfolio structure
├── styles.css      # CSS styling and responsive design
└── README.md       # This file
```

## Technologies Used

- HTML5
- CSS3
- Responsive Design (Flexbox & Grid)

## License

This project is open source and available under the MIT License.
