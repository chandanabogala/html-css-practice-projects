// WFH-T4 Task Showcase JavaScript Database and Core Logic

const tasksDatabase = {
    // ==========================================
    // MODULE 1: CSS Selectors & Basic Styling
    // ==========================================
    1: {
        id: 1,
        title: "Student Profile Page",
        module: 1,
        moduleName: "CSS Selectors & Basic Styling",
        description: "Create a centered profile page displaying a student's card with roll number, department, college, and profile picture. Ensure distinct heading styles and custom fonts are applied.",
        requirements: [
            "Apply different colors to headings and paragraphs.",
            "Change font family.",
            "Add border around the profile.",
            "Center the content.",
            "Add background color."
        ],
        concepts: ["Selectors", "Color", "Background", "Fonts", "Text Alignment", "Border"],
        html: `<div class="profile-card">
    <svg class="profile-img" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="50" fill="#fed7aa" />
        <circle cx="50" cy="40" r="20" fill="#ea580c" />
        <path d="M20 80C20 65 30 60 50 60C70 60 80 65 80 80" fill="#ea580c" />
    </svg>
    <h2>Alex Mercer</h2>
    <div class="roll-num">Roll No: CS2026-089</div>
    <p><strong>Department:</strong> Computer Science & Engineering</p>
    <p><strong>College:</strong> Antigravity Institute of Tech</p>
</div>`,
        css: `.profile-card {
    background: #ffffff;
    border: 4px double #ea580c;
    border-radius: 16px;
    padding: 28px;
    text-align: center;
    width: 290px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.08);
}
.profile-img {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    margin-bottom: 16px;
    border: 3px solid #f97316;
}
h2 {
    color: #0f172a;
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 6px;
}
.roll-num {
    color: #f97316;
    font-weight: 600;
    font-size: 13px;
    margin-bottom: 12px;
    text-transform: uppercase;
}
p {
    color: #475569;
    font-size: 14px;
    margin-bottom: 4px;
}`
    },
    2: {
        id: 2,
        title: "Online Resume",
        module: 1,
        moduleName: "CSS Selectors & Basic Styling",
        description: "Create an online resume displaying distinct sections such as About, Education, Skills, and Projects with rounded corners, custom paragraph styling, and clean borders.",
        requirements: [
            "Different heading styles.",
            "Different paragraph styles.",
            "Add borders.",
            "Background colors.",
            "Rounded corners."
        ],
        concepts: ["Selectors", "Color", "Border Radius", "Background", "Text Alignment"],
        html: `<div class="resume-container">
    <header>
        <h1>Jane Doe</h1>
        <p class="contact-info">Email: jane.doe@example.com | Phone: (555) 019-2834</p>
    </header>
    <section>
        <h2>About Me</h2>
        <p>Passionate software developer focusing on front-end architectures and rich web experiences. Experienced in design systems and semantic HTML implementations.</p>
    </section>
    <section>
        <h2>Education</h2>
        <p><strong>B.S. in Computer Science</strong> - Stanford University (2020 - 2024)</p>
    </section>
    <section>
        <h2>Technical Skills</h2>
        <ul>
            <li>HTML5 / CSS3 / Modern Flexbox / CSS Grid</li>
            <li>JavaScript ES6 / Node.js</li>
            <li>Responsive Design & Web Accessibility</li>
        </ul>
    </section>
</div>`,
        css: `.resume-container {
    max-width: 500px;
    margin: 0 auto;
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 32px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
header {
    border-bottom: 2px solid #3b82f6;
    padding-bottom: 16px;
    margin-bottom: 24px;
}
h1 {
    color: #1e3a8a;
    font-size: 26px;
    margin-bottom: 6px;
}
.contact-info {
    color: #64748b;
    font-size: 13px;
}
h2 {
    color: #1e293b;
    font-size: 18px;
    border-left: 4px solid #3b82f6;
    padding-left: 10px;
    margin: 20px 0 10px 0;
}
p {
    color: #334155;
    font-size: 14px;
    line-height: 1.6;
}
ul {
    margin-left: 20px;
    font-size: 14px;
    color: #334155;
}`
    },
    3: {
        id: 3,
        title: "Restaurant Menu",
        module: 1,
        moduleName: "CSS Selectors & Basic Styling",
        description: "Create a restaurant menu displaying food category headings, items, descriptions, prices, and small food illustrations with scale up transformations on hover.",
        requirements: [
            "Category headings.",
            "Food items and descriptions.",
            "Prices displayed clearly.",
            "Hover effect on food items."
        ],
        concepts: ["Selectors", "Color", "Fonts", "Transforms", "Hover Effects"],
        html: `<div class="restaurant-menu">
    <h1>Bistro Antigravity</h1>
    
    <h3 class="menu-category">Mains</h3>
    <div class="menu-item">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="8" fill="#fef2f2" />
            <circle cx="50" cy="50" r="30" fill="#fca5a5" />
            <circle cx="45" cy="45" r="5" fill="#ef4444" />
            <circle cx="58" cy="55" r="5" fill="#ef4444" />
        </svg>
        <div class="item-details">
            <div class="item-title">Artisan Pepperoni Pizza</div>
            <p>Fresh mozzarella, basil leaves, pepperoni cups, drizzled with hot honey.</p>
        </div>
        <div class="item-price">$18.99</div>
    </div>
    
    <div class="menu-item">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" rx="8" fill="#fef3c7" />
            <ellipse cx="50" cy="55" rx="35" ry="20" fill="#f59e0b" />
            <path d="M25 45Q50 30 75 45" stroke="#d97706" stroke-width="6" fill="none" />
        </svg>
        <div class="item-details">
            <div class="item-title">Golden Tonkatsu Ramen</div>
            <p>Rich pork broth, soft boiled egg, scallions, chashu pork belly slices.</p>
        </div>
        <div class="item-price">$16.50</div>
    </div>
</div>`,
        css: `.restaurant-menu {
    background-color: #fafaf9;
    padding: 24px;
    font-family: 'Georgia', serif;
}
h1 {
    text-align: center;
    color: #7c2d12;
    margin-bottom: 24px;
    font-size: 24px;
    border-bottom: 2px dashed #fed7aa;
    padding-bottom: 12px;
}
.menu-category {
    font-size: 18px;
    color: #c2410c;
    margin: 16px 0 10px;
    font-style: italic;
}
.menu-item {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 14px;
    padding: 8px;
    border-radius: 8px;
    transition: transform 0.2s ease, background-color 0.2s ease;
}
.menu-item:hover {
    transform: scale(1.02);
    background-color: #fff7ed;
}
.menu-item svg {
    width: 50px;
    height: 50px;
    border-radius: 6px;
}
.item-details {
    flex: 1;
}
.item-title {
    font-size: 14.5px;
    font-weight: bold;
    color: #431407;
}
p {
    font-size: 12px;
    color: #78716c;
}
.item-price {
    font-family: monospace;
    font-weight: bold;
    color: #ea580c;
}`
    },
    4: {
        id: 4,
        title: "Product Card",
        module: 1,
        moduleName: "CSS Selectors & Basic Styling",
        description: "Design a clean product information card featuring product brand, title, rating stars, price, and a styled button.",
        requirements: [
            "Image illustration using clean layout.",
            "Product name and price tag.",
            "Rating and spacing.",
            "Add to Cart Button."
        ],
        concepts: ["Selectors", "Color", "Typography", "Spacing", "Buttons"],
        html: `<div class="product-card">
    <svg class="product-img" viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
        <rect width="200" height="150" fill="#f3f4f6" />
        <circle cx="100" cy="75" r="45" fill="#cbd5e1" />
        <path d="M75 75C75 55 90 45 100 45C110 45 125 55 125 75C125 95 110 105 100 105C90 105 75 95 75 75Z" fill="#3b82f6" opacity="0.8"/>
        <rect x="90" y="55" width="20" height="40" rx="4" fill="#1e3a8a" />
    </svg>
    <div class="product-info">
        <span class="product-brand">Audio Core</span>
        <h3 class="product-title">Sonic Pro Over-Ear Wireless</h3>
        <div class="rating">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star-half-stroke"></i>
            <span style="color:#6b7280; margin-left:4px">(42)</span>
        </div>
        <div class="price-row">
            <span class="price">$149.99</span>
            <button class="cart-btn">Add to Cart</button>
        </div>
    </div>
</div>`,
        css: `.product-card {
    background: white;
    border-radius: 12px;
    overflow: hidden;
    width: 260px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
}
.product-img {
    width: 100%;
    height: 150px;
}
.product-info {
    padding: 16px;
}
.product-brand {
    font-size: 10px;
    text-transform: uppercase;
    color: #9ca3af;
    font-weight: 700;
    margin-bottom: 4px;
    display: block;
}
.product-title {
    font-size: 15px;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 6px;
}
.rating {
    display: flex;
    color: #fbbf24;
    font-size: 11px;
    gap: 2px;
    margin-bottom: 12px;
}
.price-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.price {
    font-size: 16px;
    font-weight: 800;
    color: #111827;
}
.cart-btn {
    background: #111827;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 11px;
    cursor: pointer;
    font-weight: 600;
}`
    },
    5: {
        id: 5,
        title: "College Notice Board",
        module: 1,
        moduleName: "CSS Selectors & Basic Styling",
        description: "Design a structured announcement notices section highlighting urgent versus standard notifications, colored indicators, and dates.",
        requirements: [
            "Multiple notices list.",
            "Display clean dates.",
            "Highlight important/urgent notices in red/orange.",
            "Proper board background."
        ],
        concepts: ["Selectors", "Color", "Contrast", "Borders", "Spacing"],
        html: `<div class="board">
    <h2>College Notice Board</h2>
    
    <div class="notice urgent">
        <div class="notice-date">June 27, 2026 • Urgent</div>
        <div class="notice-title">Admit Card Distribution Schedule</div>
        <p>End semester exam admit cards will be distributed from Counter 3 starting Monday. Please clear all dues prior to collection.</p>
    </div>

    <div class="notice">
        <div class="notice-date">June 25, 2026 • General</div>
        <div class="notice-title">Campus Hackathon Registrations Open</div>
        <p>Register teams of 3-4 for 'Antigravity Hack 2026' before June 30. Exciting cash prizes and internship opportunities await!</p>
    </div>
</div>`,
        css: `.board {
    max-width: 420px;
    margin: 0 auto;
    background: #fff;
    border: 3px solid #d97706;
    border-radius: 8px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}
h2 {
    color: #78350f;
    text-align: center;
    margin-bottom: 20px;
    font-size: 20px;
}
.notice {
    border-left: 4px solid #b45309;
    padding: 12px 16px;
    background-color: #fffbeb;
    margin-bottom: 16px;
    border-radius: 0 8px 8px 0;
}
.notice.urgent {
    border-left-color: #dc2626;
    background-color: #fef2f2;
}
.notice-date {
    font-size: 11px;
    font-weight: bold;
    color: #6b7280;
}
.notice-title {
    font-size: 14.5px;
    font-weight: 700;
    color: #1e293b;
    margin: 4px 0;
}
.notice.urgent .notice-title {
    color: #991b1b;
}
p {
    font-size: 12.5px;
    color: #475569;
    line-height: 1.5;
}`
    },

    // ==========================================
    // MODULE 2: CSS Box Model
    // ==========================================
    6: {
        id: 6,
        title: "Five Info Cards",
        module: 2,
        moduleName: "CSS Box Model",
        description: "Develop 5 layout cards showcasing distinct applications of paddings, borders, widths, heights, and margins to build a complete grid layout.",
        requirements: [
            "Demonstrate Margin and Width/Height configurations.",
            "Display Border paddings and box-sizing rules.",
            "Create exactly 5 separate cards."
        ],
        concepts: ["Margin", "Padding", "Border", "Width", "Height"],
        html: `<div class="five-cards-container">
    <div class="info-card card-1">
        <h4>Small Solid</h4>
        <p>1px solid border, 12px padding.</p>
    </div>
    <div class="info-card card-2">
        <h4>Wide Charcoal</h4>
        <p>3px solid border, 24px padding.</p>
    </div>
    <div class="info-card card-3">
        <h4>Dotted Blue</h4>
        <p>Dashed border, 16px padding.</p>
    </div>
    <div class="info-card card-4">
        <h4>Double Green</h4>
        <p>Double border, 8px padding.</p>
    </div>
    <div class="info-card card-5">
        <h4>Thick Orange</h4>
        <p>2px border, 20px padding.</p>
    </div>
</div>`,
        css: `.five-cards-container {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
    background-color: #f8fafc;
}
.info-card {
    background: white;
    border-radius: 8px;
    box-sizing: border-box;
    box-shadow: 0 2px 4px rgba(0,0,0,0.03);
}
.card-1 { width: 130px; height: 130px; padding: 12px; border: 1px solid #cbd5e1; margin: 4px; }
.card-2 { width: 150px; height: 150px; padding: 24px; border: 3px solid #64748b; margin: 8px; }
.card-3 { width: 160px; height: 160px; padding: 16px; border: 1.5px dashed #3b82f6; margin: 12px; }
.card-4 { width: 140px; height: 140px; padding: 8px; border: 5px double #10b981; margin: 0px; }
.card-5 { width: 155px; height: 155px; padding: 20px; border: 2px solid #f59e0b; margin: 16px; }
h4 { margin-bottom: 4px; font-size: 13px; color: #1e293b; }
p { font-size: 11px; color: #64748b; }`
    },
    7: {
        id: 7,
        title: "Business Card",
        module: 2,
        moduleName: "CSS Box Model",
        description: "Design a professional business card demonstrating strict box sizing layouts with an aligned custom company logo, position details, and contact fields.",
        requirements: [
            "Incorporate a logo placeholder.",
            "Display name and title correctly.",
            "Implement correct paddings and dimensions using the Box Model."
        ],
        concepts: ["Box Model", "Padding", "Margin", "Dimensions", "Shadows"],
        html: `<div class="biz-card">
    <div class="card-header">
        <div>
            <h3>Robert Downey</h3>
            <div class="role">Lead Technical Architect</div>
        </div>
        <div class="logo">AG</div>
    </div>
    <div class="card-footer">
        <p><i class="fa-solid fa-envelope"></i> robert.d@antigravity.io</p>
        <p><i class="fa-solid fa-phone"></i> +1 (415) 892-0941</p>
        <p><i class="fa-solid fa-globe"></i> www.antigravity.io</p>
    </div>
</div>`,
        css: `.biz-card {
    width: 300px;
    height: 170px;
    background: #1e293b;
    color: white;
    border-radius: 8px;
    padding: 24px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.12);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
.card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
}
.logo {
    width: 32px;
    height: 32px;
    background: #f97316;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 12px;
}
h3 {
    font-size: 16px;
    font-weight: 700;
}
.role {
    font-size: 11px;
    color: #94a3b8;
}
.card-footer {
    font-size: 11px;
    color: #94a3b8;
    border-top: 1px solid #334155;
    padding-top: 8px;
}
p { margin: 2px 0; }`
    },
    8: {
        id: 8,
        title: "Login Form",
        module: 2,
        moduleName: "CSS Box Model",
        description: "Create an accessible login form with input padding, margins, custom borders, border-radius, and subtle box shadows.",
        requirements: [
            "Ensure padding inside input elements is set.",
            "Spaced elements using margin.",
            "Use border-radius and shadow effects."
        ],
        concepts: ["Padding", "Margin", "Border Radius", "Shadows", "Form Styling"],
        html: `<div class="login-box">
    <h2>Secure Login</h2>
    <div class="input-group">
        <input type="email" placeholder="Email Address" aria-label="Email" required />
    </div>
    <div class="input-group">
        <input type="password" placeholder="Password" aria-label="Password" required />
    </div>
    <button type="submit">Sign In</button>
</div>`,
        css: `.login-box {
    background: white;
    padding: 32px;
    border-radius: 12px;
    box-shadow: 0 10px 25px -5px rgba(0,0,0,0.08);
    width: 290px;
}
h2 {
    text-align: center;
    font-size: 18px;
    margin-bottom: 20px;
    color: #0f172a;
}
.input-group {
    margin-bottom: 16px;
}
input {
    width: 100%;
    padding: 10px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 13.5px;
}
button {
    width: 100%;
    padding: 11px;
    background-color: #4f46e5;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: bold;
    cursor: pointer;
}`
    },
    9: {
        id: 9,
        title: "Event Invitation Card",
        module: 2,
        moduleName: "CSS Box Model",
        description: "Create an event invitation card featuring title, date, location details, and a responsive RSVP button.",
        requirements: [
            "Display event details: Title, Date, Time, Venue.",
            "Include RSVP Action button.",
            "Modern card styling with custom margins."
        ],
        concepts: ["Padding", "Margin", "Borders", "Buttons"],
        html: `<div class="invite-card">
    <h4>Annual Tech Gala</h4>
    <h2>Innovation & Beyond</h2>
    <div class="details"><i class="fa-regular fa-calendar-days"></i> October 14, 2026</div>
    <div class="details"><i class="fa-regular fa-clock"></i> 7:00 PM - 11:00 PM</div>
    <div class="details"><i class="fa-solid fa-map-pin"></i> Grand Ballroom, Paris</div>
    <button class="rsvp-btn" onclick="alert('Thank you for your RSVP!')">RSVP Now</button>
</div>`,
        css: `.invite-card {
    background: white;
    border: 1px solid #e7e5e4;
    border-radius: 12px;
    padding: 28px;
    text-align: center;
    width: 280px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.03);
}
h4 {
    text-transform: uppercase;
    font-size: 10px;
    color: #a8a29e;
    letter-spacing: 2px;
    margin-bottom: 8px;
}
h2 {
    font-family: Georgia, serif;
    font-size: 20px;
    color: #44403c;
    margin-bottom: 12px;
}
.details {
    font-size: 12px;
    color: #78716c;
    margin: 6px 0;
}
.rsvp-btn {
    margin-top: 16px;
    background-color: #1c1917;
    color: white;
    padding: 8px 20px;
    border-radius: 6px;
    border: none;
    font-weight: 600;
    cursor: pointer;
}`
    },
    10: {
        id: 10,
        title: "Pricing Card",
        module: 2,
        moduleName: "CSS Box Model",
        description: "Build a premium subscription pricing tier list showcasing plan descriptions, feature checkmarks, monthly billing, and call-to-actions.",
        requirements: [
            "Display plan name and pricing details.",
            "Display features list.",
            "Include 'Buy Plan' button."
        ],
        concepts: ["Box Model", "Shadow", "Borders", "Buttons"],
        html: `<div class="pricing-card">
    <div class="plan-name">Pro Developer</div>
    <div class="price">$29<span style="font-size:14px;color:#94a3b8">/mo</span></div>
    <ul>
        <li><i class="fa-solid fa-check" style="color:#10b981"></i> Unlimited Projects</li>
        <li><i class="fa-solid fa-check" style="color:#10b981"></i> 50GB Cloud Storage</li>
        <li><i class="fa-solid fa-check" style="color:#10b981"></i> Premium 24/7 Support</li>
        <li><i class="fa-solid fa-check" style="color:#10b981"></i> API Integrations</li>
    </ul>
    <button class="buy-btn">Upgrade Now</button>
</div>`,
        css: `.pricing-card {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 28px;
    width: 250px;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0,0,0,0.02);
}
.plan-name {
    font-weight: bold;
    color: #64748b;
    font-size: 13px;
}
.price {
    font-size: 28px;
    font-weight: 800;
    color: #0f172a;
    margin: 10px 0;
}
ul {
    list-style: none;
    padding: 0;
    margin-bottom: 20px;
    text-align: left;
}
li {
    font-size: 12.5px;
    color: #475569;
    margin: 8px 0;
}
.buy-btn {
    width: 100%;
    padding: 10px;
    background: #0f172a;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
}`
    },

    // ==========================================
    // MODULE 3: CSS Position
    // ==========================================
    11: {
        id: 11,
        title: "Fixed Navigation Bar",
        module: 3,
        moduleName: "CSS Position",
        description: "Implement a responsive navigation bar anchored to the viewport top utilizing position: fixed.",
        requirements: [
            "Navigation must remain locked to viewport top.",
            "Contains logo and menu list links."
        ],
        concepts: ["Position Fixed", "Z-Index", "Header Layout"],
        html: `<div class="fixed-nav-wrapper">
    <div class="fixed-nav">
        <h4>AG-Tech</h4>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Docs</a></li>
        </ul>
    </div>
    <div class="content">
        <h3>Fixed Position Demo</h3>
        <p>Scroll within this card container to observe how the header bar remains pinned to the top of the content viewport.</p>
        <p style="margin-top: 150px">Additional dummy content to enable scrolling.</p>
        <p style="margin-top: 150px">End of scrolling demo.</p>
    </div>
</div>`,
        css: `.fixed-nav-wrapper {
    position: relative;
    padding-top: 50px;
    min-height: 250px;
}
.fixed-nav {
    position: absolute; /* Using absolute inside container frame for preview emulation */
    top: 0;
    left: 0;
    right: 0;
    height: 44px;
    background-color: #1e293b;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 16px;
    z-index: 50;
}
.fixed-nav h4 {
    font-weight: bold;
}
.fixed-nav ul {
    display: flex;
    list-style: none;
    gap: 12px;
    font-size: 12px;
}
.fixed-nav a {
    color: #cbd5e1;
    text-decoration: none;
}
.content {
    padding: 16px;
    font-size: 13px;
}`
    },
    12: {
        id: 12,
        title: "Back to Top Button",
        module: 3,
        moduleName: "CSS Position",
        description: "Create a floating action button pinned to the bottom right corner of the page using position: fixed.",
        requirements: [
            "Pin the floating button in the bottom right corner.",
            "Use position: fixed;"
        ],
        concepts: ["Position Fixed", "Floating Action Button", "Z-index"],
        html: `<div class="back-to-top-demo" id="scroll-demo-container">
    <h3>Back to Top Demo</h3>
    <p>Scroll down to reach the bottom, then click the blue button to return to the top.</p>
    <div style="height: 350px;"></div>
    <button class="top-btn" onclick="document.getElementById('scroll-demo-container').scrollTop = 0">
        <i class="fa-solid fa-arrow-up"></i>
    </button>
</div>`,
        css: `.back-to-top-demo {
    position: relative;
    height: 300px;
    overflow-y: scroll;
    padding: 16px;
}
.top-btn {
    position: absolute; /* emulation inside preview card */
    bottom: 16px;
    right: 16px;
    background-color: #3b82f6;
    color: white;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 14px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}`
    },
    13: {
        id: 13,
        title: "Notification Badge",
        module: 3,
        moduleName: "CSS Position",
        description: "Create a notification badge aligned absolutely to the top-right corner of a relative parent bell icon.",
        requirements: [
            "Position badge absolutely inside parent relative element.",
            "Display bell icon."
        ],
        concepts: ["Position Absolute", "Position Relative", "Badge Alignment"],
        html: `<div class="badge-stage">
    <div class="icon-container">
        <i class="fa-regular fa-bell"></i>
        <span class="badge">9</span>
    </div>
</div>`,
        css: `.badge-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
}
.icon-container {
    position: relative;
    font-size: 28px;
    color: #475569;
}
.badge {
    position: absolute;
    top: -3px;
    right: -3px;
    background-color: #ef4444;
    color: white;
    font-size: 9px;
    font-weight: bold;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid white;
}`
    },
    14: {
        id: 14,
        title: "Image Text Overlay",
        module: 3,
        moduleName: "CSS Position",
        description: "Design an image card containing an absolute text discount overlay badge ('SALE 50%') inside a relative parent wrapper.",
        requirements: [
            "Implement image card base.",
            "Display 'SALE 50%' badge using position: absolute.",
            "Position label text correctly."
        ],
        concepts: ["Position Absolute", "Overlay Effect", "Gradients"],
        html: `<div class="overlay-stage">
    <div class="overlay-container">
        <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#4f46e5" />
                    <stop offset="100%" stop-color="#06b6d4" />
                </linearGradient>
            </defs>
            <rect width="300" height="200" fill="url(#g)" />
            <circle cx="220" cy="80" r="50" fill="white" opacity="0.1" />
        </svg>
        <span class="badge">SALE 50%</span>
        <div class="title">Sonic Voyager Active Headphones</div>
    </div>
</div>`,
        css: `.overlay-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 250px;
}
.overlay-container {
    position: relative;
    width: 250px;
    height: 160px;
    border-radius: 8px;
    overflow: hidden;
}
.badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background-color: #ef4444;
    color: white;
    font-size: 10px;
    font-weight: 800;
    padding: 3px 6px;
    border-radius: 4px;
}
.title {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(transparent, rgba(0,0,0,0.6));
    color: white;
    padding: 12px;
    font-size: 13.5px;
    font-weight: bold;
}`
    },
    15: {
        id: 15,
        title: "Sticky Navigation Bar",
        module: 3,
        moduleName: "CSS Position",
        description: "Design a sub-header menu navigation that scrolls naturally with page content until it hits the top viewport limit, locking in place.",
        requirements: [
            "Use position: sticky;",
            "Locks header to the top when scrolling past."
        ],
        concepts: ["Position Sticky", "Navigation Layout", "Z-index"],
        html: `<div class="sticky-demo-container">
    <div class="banner">Welcome to AG Tech Portal</div>
    <div class="sticky-nav">
        <a href="#">Overview</a>
        <a href="#">Syllabus</a>
        <a href="#">Faculty</a>
    </div>
    <div class="content">
        <h3>Sticky Navigation Demo</h3>
        <p>Scroll down to see the white tab menu header lock at the top of the card container.</p>
        <p style="margin-top: 150px">Scroll section content...</p>
        <p style="margin-top: 150px">Additional section content...</p>
    </div>
</div>`,
        css: `.sticky-demo-container {
    height: 300px;
    overflow-y: auto;
    background-color: #f8fafc;
}
.banner {
    background-color: #f43f5e;
    color: white;
    padding: 30px;
    text-align: center;
    font-size: 15px;
    font-weight: bold;
}
.sticky-nav {
    position: sticky;
    top: 0;
    background-color: white;
    border-bottom: 1px solid #e2e8f0;
    padding: 10px 16px;
    z-index: 50;
    display: flex;
    gap: 12px;
}
.sticky-nav a {
    color: #475569;
    text-decoration: none;
    font-weight: 600;
    font-size: 12px;
}
.content {
    padding: 16px;
    font-size: 13px;
}`
    },

    // ==========================================
    // MODULE 4: Flexbox
    // ==========================================
    16: {
        id: 16,
        title: "Responsive Navigation",
        module: 4,
        moduleName: "Flexbox",
        description: "Construct a responsive Flexbox navigation bar that aligns row items inline on desktops and transitions into stack column layouts on mobile devices.",
        requirements: [
            "Utilize Flexbox alignments.",
            "Inline display on larger width viewports.",
            "Stacked layout on mobile screen layouts."
        ],
        concepts: ["Flexbox", "Flex Direction", "Media Queries", "Alignment"],
        html: `<div class="flex-nav-demo">
    <div class="flex-nav">
        <div class="logo">Antigravity</div>
        <ul class="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#" class="login-btn">Login</a></li>
        </ul>
    </div>
</div>`,
        css: `.flex-nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    background: white;
    padding: 14px 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}
.logo {
    font-weight: 800;
    color: #0f172a;
    font-size: 15px;
}
.nav-links {
    display: flex;
    list-style: none;
    gap: 16px;
    font-size: 13px;
    align-items: center;
}
.nav-links a {
    text-decoration: none;
    color: #475569;
}
.login-btn {
    background: #0f172a;
    color: white !important;
    padding: 4px 10px;
    border-radius: 4px;
}
@media (max-width: 480px) {
    .flex-nav {
        flex-direction: column;
        gap: 12px;
        text-align: center;
    }
    .nav-links {
        flex-direction: column;
        gap: 8px;
    }
}`
    },
    17: {
        id: 17,
        title: "Service Cards",
        module: 4,
        moduleName: "Flexbox",
        description: "Develop four separate informational service cards with equal sizing, margins, and distributions using Flexbox layouts.",
        requirements: [
            "Create exactly 4 service card items.",
            "Achieve equal spacing using Flexbox layouts."
        ],
        concepts: ["Flexbox", "Justify Content", "Flex Grow", "Spacing"],
        html: `<div class="cards-stage">
    <div class="cards-container">
        <div class="service-card">
            <h4>Development</h4>
            <p>Full stack web build services.</p>
        </div>
        <div class="service-card">
            <h4>Design UI</h4>
            <p>High fidelity prototype solutions.</p>
        </div>
        <div class="service-card">
            <h4>DevOps</h4>
            <p>Cloud architecture deployment setup.</p>
        </div>
        <div class="service-card">
            <h4>SEO Marketing</h4>
            <p>Organic conversion optimization.</p>
        </div>
    </div>
</div>`,
        css: `.cards-container {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
    padding: 16px;
    background-color: #f8fafc;
}
.service-card {
    flex: 1;
    min-width: 110px;
    background: white;
    padding: 14px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
}
h4 {
    font-size: 13px;
    margin-bottom: 4px;
    color: #0f172a;
}
p {
    font-size: 11px;
    color: #64748b;
}`
    },
    18: {
        id: 18,
        title: "Employee Profile Cards",
        module: 4,
        moduleName: "Flexbox",
        description: "Implement a directory of employee profile cards showing contact email links, designations, and vector illustrations.",
        requirements: [
            "Display profile image or illustration.",
            "Show Name and Position details.",
            "Display direct email link."
        ],
        concepts: ["Flexbox Layout", "Flex Direction", "Align Items", "Card Design"],
        html: `<div class="employees-stage">
    <div class="employees-flex">
        <div class="emp-card">
            <svg class="emp-avatar" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="32" fill="#bfdbfe"/>
                <circle cx="32" cy="24" r="12" fill="#2563eb"/>
                <path d="M12 50C12 42 20 40 32 40C44 40 52 42 52 50" fill="#2563eb"/>
            </svg>
            <h4>Marcus Aurelius</h4>
            <div class="role">Chief Engineering Officer</div>
            <a href="mailto:marcus@example.com" class="email">marcus@example.com</a>
        </div>
        <div class="emp-card">
            <svg class="emp-avatar" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="32" fill="#fed7aa"/>
                <circle cx="32" cy="24" r="12" fill="#ea580c"/>
                <path d="M12 50C12 42 20 40 32 40C44 40 52 42 52 50" fill="#ea580c"/>
            </svg>
            <h4>Julia Caesar</h4>
            <div class="role">Lead UX Designer</div>
            <a href="mailto:julia@example.com" class="email">julia@example.com</a>
        </div>
    </div>
</div>`,
        css: `.employees-flex {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
    justify-content: center;
    padding: 16px;
}
.emp-card {
    background: white;
    border-radius: 12px;
    padding: 18px;
    text-align: center;
    width: 170px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.02);
    display: flex;
    flex-direction: column;
    align-items: center;
}
.emp-avatar {
    width: 50px;
    height: 50px;
    margin-bottom: 10px;
}
h4 {
    font-size: 13.5px;
    color: #0f172a;
    margin-bottom: 2px;
}
.role {
    font-size: 11px;
    color: #64748b;
    margin-bottom: 8px;
}
.email {
    font-size: 11px;
    color: #3b82f6;
    text-decoration: none;
}`
    },
    19: {
        id: 19,
        title: "Testimonial Section",
        module: 4,
        moduleName: "Flexbox",
        description: "Design a customer feedback matrix containing 6 formatted testimonial quote blocks aligned uniformly using Flexbox.",
        requirements: [
            "Incorporate exactly six review blocks.",
            "Display quotes and author details clearly."
        ],
        concepts: ["Flexbox Wrap", "Alignment", "Grid emulate with Flex"],
        html: `<div class="testimonials-stage">
    <div class="testimonials-grid">
        <div class="test-card">
            <p>"Antigravity tools completely optimized our front-end deployment flow."</p>
            <div class="author">CEO, AppScale</div>
        </div>
        <div class="test-card">
            <p>"Clean layouts and easy code structure. Recommended."</p>
            <div class="author">Lead Engineer, NextDev</div>
        </div>
        <div class="test-card">
            <p>"Fantastic templates, saved weeks of architectural setup."</p>
            <div class="author">Dev, CloudOps</div>
        </div>
        <div class="test-card">
            <p>"High performance rendering out of the box."</p>
            <div class="author">CTO, WebCore</div>
        </div>
        <div class="test-card">
            <p>"Outstanding customer care and clear documentations."</p>
            <div class="author">Founder, Pixelflow</div>
        </div>
        <div class="test-card">
            <p>"Highly optimized, minimal footprints, standard codes."</p>
            <div class="author">Architect, AlphaTech</div>
        </div>
    </div>
</div>`,
        css: `.testimonials-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
    padding: 16px;
}
.test-card {
    background: white;
    padding: 12px;
    border-radius: 8px;
    width: 200px;
    border: 1px solid #e2e8f0;
}
p {
    font-size: 11.5px;
    color: #475569;
    font-style: italic;
    margin-bottom: 8px;
}
.author {
    font-weight: bold;
    font-size: 11px;
    color: #0f172a;
    text-align: right;
}`
    },
    20: {
        id: 20,
        title: "Footer Layout",
        module: 4,
        moduleName: "Flexbox",
        description: "Build a responsive web application footer utilizing Flexbox spacing rules to align columns for links, social links, and about notes.",
        requirements: [
            "Incorporate categories: About, Quick Links, Contacts, Social Media.",
            "Clean layout and dark contrast."
        ],
        concepts: ["Flexbox Wrap", "Justify Content", "Footer styling"],
        html: `<div class="footer-demo">
    <div class="footer-container">
        <div class="footer-col">
            <h4>About Tech</h4>
            <p style="font-size:11px;line-height:1.5">Pioneering lightweight design frameworks for modern web developers.</p>
        </div>
        <div class="footer-col">
            <h4>Quick Links</h4>
            <ul>
                <li><a href="#">Guides</a></li>
                <li><a href="#">CLI Tools</a></li>
                <li><a href="#">Changelog</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Contact Info</h4>
            <p style="font-size:11px">Email: support@tech.io</p>
            <p style="font-size:11px">Office: Paris, France</p>
        </div>
        <div class="footer-col">
            <h4>Social Media</h4>
            <div class="social-icons" style="display:flex;gap:10px;font-size:14px;margin-top:6px">
                <a href="#"><i class="fa-brands fa-github"></i></a>
                <a href="#"><i class="fa-brands fa-twitter"></i></a>
                <a href="#"><i class="fa-brands fa-linkedin"></i></a>
            </div>
        </div>
    </div>
</div>`,
        css: `.footer-demo {
    background-color: #0f172a;
    color: #94a3b8;
    padding: 24px 16px;
}
.footer-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 16px;
}
.footer-col {
    min-width: 120px;
    flex: 1;
}
h4 {
    color: white;
    margin-bottom: 10px;
    font-size: 12.5px;
}
ul {
    list-style: none;
    font-size: 11px;
}
li { margin-bottom: 4px; }
a {
    color: #94a3b8;
    text-decoration: none;
}
a:hover { color: white; }`
    },

    // ==========================================
    // MODULE 5: CSS Grid
    // ==========================================
    21: {
        id: 21,
        title: "Photo Gallery Grid",
        module: 5,
        moduleName: "CSS Grid",
        description: "Implement a responsive CSS photo gallery rearranging columns dynamically across breakpoints (4 columns desktop, 2 columns tablet, 1 column mobile).",
        requirements: [
            "Use CSS Grid layout.",
            "Breakpoints configurations: 4 Columns Desktop, 2 Tablet, 1 Mobile."
        ],
        concepts: ["CSS Grid", "Grid Template Columns", "Breakpoints", "Media Queries"],
        html: `<div class="gallery-stage">
    <div class="gallery-grid">
        <div class="gallery-item" style="background:#bfdbfe"></div>
        <div class="gallery-item" style="background:#fed7aa"></div>
        <div class="gallery-item" style="background:#bbf7d0"></div>
        <div class="gallery-item" style="background:#fbcfe8"></div>
        <div class="gallery-item" style="background:#ddd6fe"></div>
        <div class="gallery-item" style="background:#fef08a"></div>
    </div>
</div>`,
        css: `.gallery-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    padding: 12px;
}
.gallery-item {
    border-radius: 6px;
    height: 100px;
}
@media (max-width: 768px) {
    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
@media (max-width: 480px) {
    .gallery-grid {
        grid-template-columns: 1fr;
    }
}`
    },
    22: {
        id: 22,
        title: "Dashboard Layout",
        module: 5,
        moduleName: "CSS Grid",
        description: "Design a classic application dashboard interface layout featuring Header, Sidebar, Main Content, and Footer grid blocks.",
        requirements: [
            "Utilize CSS grid-template-areas or column tracks.",
            "Sections must map to: Header, Sidebar, Main Content, Footer."
        ],
        concepts: ["Grid Template Areas", "Grid Rows / Columns", "Dashboard UI"],
        html: `<div class="dash-stage">
    <div class="dash-grid">
        <div class="grid-head">Header Navigation</div>
        <div class="grid-side">Sidebar Controls</div>
        <div class="grid-main">
            <h3>Workspace Panel</h3>
            <p>Main content area rendered with responsive CSS grid templates.</p>
        </div>
        <div class="grid-foot">Footer © 2026 Admin</div>
    </div>
</div>`,
        css: `.dash-grid {
    display: grid;
    grid-template-areas: 
        "head head"
        "side main"
        "foot foot";
    grid-template-columns: 80px 1fr;
    grid-template-rows: 32px 140px 24px;
    gap: 6px;
    padding: 8px;
    background-color: #f1f5f9;
}
.grid-head { grid-area: head; background: #3b82f6; color: white; display: flex; align-items: center; padding-left: 10px; font-weight: bold; font-size: 11px; }
.grid-side { grid-area: side; background: #64748b; color: white; padding: 6px; font-size: 10px; }
.grid-main { grid-area: main; background: white; padding: 10px; border: 1px solid #cbd5e1; font-size: 11px; }
.grid-foot { grid-area: foot; background: #1e293b; color: #94a3b8; text-align: center; font-size: 9px; display: flex; align-items: center; justify-content: center; }`
    },
    23: {
        id: 23,
        title: "Magazine Layout",
        module: 5,
        moduleName: "CSS Grid",
        description: "Design an editorial news magazine frontpage layout containing a large featured main story next to side articles.",
        requirements: [
            "Define featured story column area.",
            "Display supplementary side headlines."
        ],
        concepts: ["CSS Grid", "Magazine Design", "Visual Hierarchy"],
        html: `<div class="mag-stage">
    <div class="mag-grid">
        <div class="featured">
            <svg viewBox="0 0 200 80" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:80px;border-radius:4px;margin-bottom:8px">
                <rect width="200" height="80" fill="#fed7aa"/>
                <text x="50" y="45" font-family="Georgia" font-size="12" fill="#7c2d12">FEATURED STORY GRAPHIC</text>
            </svg>
            <h3>Breakthroughs in Quantum Supercomputing</h3>
            <p style="font-size:11px;color:#44403c">Researchers achieve record-breaking coherence times at room temperature, paving path forward for consumer-grade processors.</p>
        </div>
        <div class="side-headlines">
            <h4 style="border-bottom:1px solid #e7e5e4;padding-bottom:4px">Opinion</h4>
            <p style="font-size:11px;margin-top:6px"><strong>AI and Copyrights:</strong> Where do we draw the line? Rules & ethics.</p>
            <p style="font-size:11px;margin-top:10px"><strong>The Clean Tech Rise:</strong> Wind and solar energy grids exceed capacity forecasts.</p>
        </div>
    </div>
</div>`,
        css: `.mag-stage {
    padding: 16px;
    background-color: #fafaf9;
    font-family: Georgia, serif;
}
.mag-grid {
    display: grid;
    grid-template-columns: 1.8fr 1fr;
    gap: 16px;
}
.featured {
    border-right: 1px solid #e7e5e4;
    padding-right: 16px;
}
h3 { font-size: 15px; color: #1c1917; margin-bottom: 6px; }
h4 { font-size: 11px; color: #78716c; text-transform: uppercase; }`
    },
    24: {
        id: 24,
        title: "Student Dashboard",
        module: 5,
        moduleName: "CSS Grid",
        description: "Design a modular student admin dashboard detailing scores, attendance percentages, assignment deadlines, and notification alerts.",
        requirements: [
            "Grid dashboard layout.",
            "Display scores, attendance, assignments, and notification cards."
        ],
        concepts: ["CSS Grid", "Card layouts", "Dashboard widgets"],
        html: `<div class="student-dash">
    <div class="stud-grid">
        <div class="card">
            <div class="title">Attendance</div>
            <div class="value">94.8%</div>
        </div>
        <div class="card">
            <div class="title">Average Marks</div>
            <div class="value">88 / 100</div>
        </div>
        <div class="card">
            <div class="title">Assignments</div>
            <div class="value">2 Pending</div>
        </div>
        <div class="card" style="background:#eff6ff;border-color:#bfdbfe">
            <div class="title" style="color:#2563eb">Notifications</div>
            <div class="value" style="font-size:11px;font-weight:normal;color:#1e3a8a;margin-top:4px">Term exams begin on July 20th.</div>
        </div>
    </div>
</div>`,
        css: `.student-dash {
    background-color: #f1f5f9;
    padding: 16px;
}
.stud-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
    gap: 8px;
}
.card {
    background: white;
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
}
.title { font-size: 10px; color: #64748b; font-weight: bold; text-transform: uppercase; }
.value { font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 4px; }`
    },
    25: {
        id: 25,
        title: "Admin Panel Grid",
        module: 5,
        moduleName: "CSS Grid",
        description: "Design a complete admin control panel containing widgets for server health metrics, database queries, and bandwidth using CSS Grid.",
        requirements: [
            "Use CSS Grid layout.",
            "Create modular dashboard card panels."
        ],
        concepts: ["CSS Grid", "Admin layouts", "Dark Theme widgets"],
        html: `<div class="admin-panel-stage">
    <div class="admin-grid">
        <div class="stat-box">
            <div style="font-size:11px;color:#94a3b8">SERVER HEALTH</div>
            <div style="font-size:20px;font-weight:800;margin-top:4px;color:#10b981">99.98%</div>
        </div>
        <div class="stat-box">
            <div style="font-size:11px;color:#94a3b8">ACTIVE SESSIONS</div>
            <div style="font-size:20px;font-weight:800;margin-top:4px;color:#3b82f6">14,892</div>
        </div>
        <div class="stat-box">
            <div style="font-size:11px;color:#94a3b8">QUERY LATENCY</div>
            <div style="font-size:20px;font-weight:800;margin-top:4px;color:#f59e0b">8.2ms</div>
        </div>
    </div>
</div>`,
        css: `.admin-panel-stage {
    background-color: #090d16;
    padding: 16px;
}
.admin-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}
.stat-box {
    background: #1e293b;
    border: 1px solid #334155;
    padding: 12px;
    border-radius: 8px;
    color: white;
}`
    },

    // ==========================================
    // MODULE 6: CSS Animation
    // ==========================================
    26: {
        id: 26,
        title: "Loading Spinner",
        module: 6,
        moduleName: "CSS Animation",
        description: "Create an infinite circular spinning wheel loading indicator using CSS keyframes and transforms.",
        requirements: [
            "Implement circular spinner border outline.",
            "Configure infinite rotation using CSS keyframes."
        ],
        concepts: ["CSS Animation", "Keyframes", "Transform Rotate", "Infinite Loop"],
        html: `<div class="spinner-stage">
    <div class="spinner"></div>
</div>`,
        css: `.spinner-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
}
.spinner {
    width: 36px;
    height: 36px;
    border: 3.5px solid #cbd5e1;
    border-top: 3.5px solid #3b82f6;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}
@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}`
    },
    27: {
        id: 27,
        title: "Bouncing Ball",
        module: 6,
        moduleName: "CSS Animation",
        description: "Develop a realistic ball bouncing animation utilizing keyframe coordinates, ease-in-out properties, and compression squishing on impact.",
        requirements: [
            "Configure vertical bouncing path coordinates.",
            "Implement compression/squish effects upon impact."
        ],
        concepts: ["CSS Animation", "Keyframes", "Timing Function", "Squish effect"],
        html: `<div class="bounce-stage">
    <div class="ball"></div>
</div>`,
        css: `.bounce-stage {
    position: relative;
    height: 200px;
    background-color: #1e293b;
    overflow: hidden;
}
.ball {
    position: absolute;
    left: 50%;
    margin-left: -12px;
    width: 24px;
    height: 24px;
    background-color: #f97316;
    border-radius: 50%;
    animation: bounce 1.8s ease-in-out infinite alternate;
}
@keyframes bounce {
    0% { top: 15px; transform: scaleY(1) scaleX(1); }
    90% { top: 160px; transform: scaleY(1) scaleX(1); }
    100% { top: 164px; transform: scaleY(0.7) scaleX(1.3); }
}`
    },
    28: {
        id: 28,
        title: "Rotating Logo",
        module: 6,
        moduleName: "CSS Animation",
        description: "Build an interactive logo tile widget that initiates a 360-degree rotation transition upon user hover.",
        requirements: [
            "SVG logo tile.",
            "Initiate spin animation upon hovering."
        ],
        concepts: ["Transforms", "CSS Animation", "Hover triggers"],
        html: `<div class="logo-stage">
    <div class="logo">AG</div>
</div>`,
        css: `.logo-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
}
.logo {
    width: 50px;
    height: 50px;
    background-color: #8b5cf6;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 20px;
    font-weight: 800;
    transition: transform 0.5s ease;
}
.logo:hover {
    transform: rotate(360deg);
}`
    },
    29: {
        id: 29,
        title: "Animated Progress Bar",
        module: 6,
        moduleName: "CSS Animation",
        description: "Create an animated loading progress bar that grows smoothly from 0% to 75% width upon preview loading.",
        requirements: [
            "Define progress bar track background.",
            "Animate width loading transition using CSS keyframes."
        ],
        concepts: ["CSS Keyframes", "Width Animation", "Transition Timings"],
        html: `<div class="progress-stage">
    <div class="bar-bg">
        <div class="bar-fill" id="bar-fill-element"></div>
    </div>
    <button style="margin-top: 16px; padding: 4px 8px; font-size:11px; cursor:pointer" onclick="const fill = document.getElementById('bar-fill-element'); fill.style.animation = 'none'; fill.offsetHeight; fill.style.animation = null;">Replay Animation</button>
</div>`,
        css: `.progress-stage {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30px;
    min-height: 200px;
}
.bar-bg {
    background-color: #e2e8f0;
    height: 12px;
    border-radius: 6px;
    width: 200px;
    overflow: hidden;
}
.bar-fill {
    background: linear-gradient(90deg, #10b981, #34d399);
    width: 0%;
    height: 100%;
    animation: fill-up 2s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
}
@keyframes fill-up {
    100% { width: 75%; }
}`
    },
    30: {
        id: 30,
        title: "Typing Text Effect",
        module: 6,
        moduleName: "CSS Animation",
        description: "Design a console logging typing effect where strings print character-by-character along with a blinking vertical cursor.",
        requirements: [
            "Typing text print-out simulation.",
            "Display blinking cursor indicator."
        ],
        concepts: ["CSS Animations", "Steps Timing", "Typewriter Effect"],
        html: `<div class="typing-stage">
    <div class="typing-txt" id="type-text-element">System connected...</div>
    <button style="margin-top: 24px; padding: 4px 8px; font-size:11px; cursor:pointer" onclick="const t = document.getElementById('type-text-element'); t.style.animation = 'none'; t.offsetHeight; t.style.animation = null;">Replay typing</button>
</div>`,
        css: `.typing-stage {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: 200px;
    background-color: #0f172a;
    color: #38bdf8;
    font-family: monospace;
}
.typing-txt {
    font-size: 14px;
    white-space: nowrap;
    overflow: hidden;
    border-right: 2px solid #38bdf8;
    width: 0%;
    animation: typing 2.5s steps(19) forwards, blink 0.75s step-end infinite;
}
@keyframes typing {
    from { width: 0%; }
    to { width: 19ch; }
}
@keyframes blink {
    from, to { border-color: transparent; }
    50% { border-color: #38bdf8; }
}`
    },

    // ==========================================
    // MODULE 7: CSS Transform & Transition
    // ==========================================
    31: {
        id: 31,
        title: "Image Zoom on Hover",
        module: 7,
        moduleName: "CSS Transform & Transition",
        description: "Create an image visualizer box that cleanly scales internal background visuals on hover without altering parent constraints.",
        requirements: [
            "Use transform: scale().",
            "Set transition durations.",
            "Ensure parent card hides overflow borders."
        ],
        concepts: ["Transform Scale", "Transitions", "Overflow Hidden"],
        html: `<div class="zoom-stage">
    <div class="card">
        <svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
            <rect width="200" height="120" fill="#3b82f6" />
            <polygon points="20,100 80,40 140,100" fill="#1d4ed8" />
            <polygon points="100,100 150,60 200,100" fill="#1e40af" />
            <circle cx="160" cy="40" r="12" fill="#fef08a" />
        </svg>
    </div>
</div>`,
        css: `.zoom-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 220px;
}
.card {
    width: 200px;
    height: 120px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}
svg {
    width: 100%;
    height: 100%;
    transition: transform 0.3s ease;
}
.card:hover svg {
    transform: scale(1.15);
}`
    },
    32: {
        id: 32,
        title: "Rotating Card",
        module: 7,
        moduleName: "CSS Transform & Transition",
        description: "Implement a 3D block projection that spins horizontally and tilts along X/Y perspective coordinates when hovered by the cursor.",
        requirements: [
            "Apply rotation transformations.",
            "Incorporate hover effects.",
            "Implement custom perspective settings."
        ],
        concepts: ["3D Transforms", "Perspective", "Hover triggers"],
        html: `<div class="rotate-stage">
    <div class="card-3d">
        <div class="card-content">Hover to Flip</div>
    </div>
</div>`,
        css: `.rotate-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 220px;
}
.card-3d {
    width: 180px;
    height: 110px;
    background: #0f172a;
    border-radius: 12px;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: bold;
    box-shadow: 0 10px 15px rgba(0,0,0,0.1);
    transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    perspective: 800px;
}
.card-3d:hover {
    transform: rotateY(180deg) rotateX(10deg);
}
.card-content {
    pointer-events: none;
}`
    },
    33: {
        id: 33,
        title: "Button Hover FX",
        module: 7,
        moduleName: "CSS Transform & Transition",
        description: "Design interactive call-to-action buttons that animate color, scale dimensions, and shadow depth upon hover.",
        requirements: [
            "Transition button color styling.",
            "Transition button scale size.",
            "Transition button box-shadow depth."
        ],
        concepts: ["Transitions", "Scale Transformations", "Shadow Transitions"],
        html: `<div class="btn-stage">
    <button class="btn-fx">Explore Modules</button>
</div>`,
        css: `.btn-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 220px;
}
.btn-fx {
    padding: 10px 24px;
    font-size: 13px;
    font-weight: bold;
    color: white;
    background-color: #3b82f6;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(59,130,246,0.1);
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}
.btn-fx:hover {
    background-color: #2563eb;
    transform: translateY(-2px);
    box-shadow: 0 8px 12px rgba(59,130,246,0.2);
}`
    },
    34: {
        id: 34,
        title: "Flipping Product Card",
        module: 7,
        moduleName: "CSS Transform & Transition",
        description: "Create a 3D dual-sided product card showing visual features on the front that rotates 180 degrees to show descriptions on the back.",
        requirements: [
            "Flipping container structure.",
            "Distinct front face (Image/Title).",
            "Distinct back face (Product Specifications/Details)."
        ],
        concepts: ["3D Rotations", "Backface Visibility", "Perspective", "Hover triggers"],
        html: `<div class="flip-stage">
    <div class="flip-container">
        <div class="flip-inner">
            <div class="face front">
                <svg viewBox="0 0 100 100" style="width:70px;height:70px;margin-bottom:8px">
                    <circle cx="50" cy="50" r="45" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
                    <path d="M30 65 L45 50 L55 60 L75 35" fill="none" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
                </svg>
                <div style="font-weight:bold;font-size:13px">AG Running Pro</div>
                <div style="color:#64748b;font-size:11px">Hover to view details</div>
            </div>
            <div class="face back">
                <div style="font-weight:bold;font-size:12px;margin-bottom:6px">Tech Specs</div>
                <p style="font-size:10px;line-height:1.4">Dual-density midsole cushioning, breathable knit upper mesh, recycled rubber outsoles.</p>
            </div>
        </div>
    </div>
</div>`,
        css: `.flip-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 250px;
}
.flip-container {
    perspective: 800px;
    width: 170px;
    height: 200px;
}
.flip-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.6s;
    transform-style: preserve-3d;
}
.flip-container:hover .flip-inner {
    transform: rotateY(180deg);
}
.face {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.03);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px;
    box-sizing: border-box;
}
.front { background: white; border: 1px solid #e2e8f0; }
.back { background: #1e293b; color: white; transform: rotateY(180deg); }`
    },
    35: {
        id: 35,
        title: "Image Gallery Enlarge",
        module: 7,
        moduleName: "CSS Transform & Transition",
        description: "Design an interactive image strip panel where hovered thumbnails expand smoothly, contracting adjacent ones using Flexbox transitions.",
        requirements: [
            "Image strip structure.",
            "Smooth transition of sizes on hover."
        ],
        concepts: ["Flex transitions", "Transition timing", "Hover triggers"],
        html: `<div class="enlarge-stage">
    <div class="enlarge-gallery">
        <div class="gallery-box" style="background:#fca5a5"></div>
        <div class="gallery-box" style="background:#93c5fd"></div>
        <div class="gallery-box" style="background:#86efac"></div>
    </div>
</div>`,
        css: `.enlarge-stage {
    padding: 16px;
    background-color: #f1f5f9;
}
.enlarge-gallery {
    display: flex;
    gap: 6px;
}
.gallery-box {
    flex: 1;
    height: 110px;
    border-radius: 6px;
    transition: flex 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.gallery-box:hover {
    flex: 2.2;
}`
    },

    // ==========================================
    // MODULE 8: Media Queries
    // ==========================================
    36: {
        id: 36,
        title: "Responsive Login Page",
        module: 8,
        moduleName: "Media Queries",
        description: "Build an adaptive login portal that adjusts inputs padding and outer container dimensions based on viewport widths.",
        requirements: [
            "Design login portal grid or cards.",
            "Transition container widths dynamically using Media Breakpoints."
        ],
        concepts: ["Media Queries", "Responsive Layouts", "Form Design"],
        html: `<div class="resp-login-stage">
    <div class="login-card">
        <h3>System Sign-In</h3>
        <p style="font-size:11px;color:#64748b;margin-bottom:12px">Access developer console workspace</p>
        <div class="form-group" style="margin-bottom:8px">
            <input type="text" placeholder="Access ID" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:4px" />
        </div>
        <button style="width:100%;padding:8px;background:#3b82f6;color:white;border:none;border-radius:4px;font-size:12px;font-weight:bold;cursor:pointer">Authenticate</button>
    </div>
</div>`,
        css: `.resp-login-stage {
    min-height: 250px;
    background-color: #cbd5e1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 16px;
}
.login-card {
    background: white;
    width: 100%;
    max-width: 380px;
    border-radius: 8px;
    padding: 24px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
}
h3 { font-size: 15px; margin-bottom: 2px; }
@media (max-width: 480px) {
    .resp-login-stage { padding: 8px; }
    .login-card { padding: 14px; }
}`
    },
    37: {
        id: 37,
        title: "Responsive Product Grid",
        module: 8,
        moduleName: "Media Queries",
        description: "Create a grid gallery of product cards shifting column counts dynamically (5 desktop, 3 tablet, 1 mobile) to support responsive scaling.",
        requirements: [
            "Desktop view: 5 Columns layout grid.",
            "Tablet view: 3 Columns layout grid.",
            "Mobile view: 1 Column layout grid."
        ],
        concepts: ["Media Breakpoints", "Grid layouts", "Column adjustments"],
        html: `<div class="resp-grid-stage">
    <div class="resp-grid">
        <div class="grid-item">Product 1</div>
        <div class="grid-item">Product 2</div>
        <div class="grid-item">Product 3</div>
        <div class="grid-item">Product 4</div>
        <div class="grid-item">Product 5</div>
    </div>
</div>`,
        css: `.resp-grid-stage {
    background-color: #f8fafc;
    padding: 16px;
}
.resp-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
}
.grid-item {
    background: white;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #cbd5e1;
    font-size: 10px;
    text-align: center;
    font-weight: bold;
}
@media (max-width: 1024px) {
    .resp-grid { grid-template-columns: repeat(3, 1fr); }
}
@media (max-width: 480px) {
    .resp-grid { grid-template-columns: 1fr; }
}`
    },
    38: {
        id: 38,
        title: "Responsive Portfolio",
        module: 8,
        moduleName: "Media Queries",
        description: "Design an online portfolio page that switches structure from a 2-column split (desktop) to a single-column layout on smaller screens.",
        requirements: [
            "Split 2-column sidebar layout.",
            "Rearrange sidebar stacked on top/bottom for mobile devices."
        ],
        concepts: ["Responsive Columns", "Mobile Stack", "Visual Layouts"],
        html: `<div class="resp-portfolio-stage">
    <div class="grid-container">
        <div class="sidebar-col">
            <h4 style="font-size:13px;color:#1e293b">Contact Card</h4>
            <p style="font-size:11px;color:#64748b">Location: San Francisco, CA</p>
        </div>
        <div class="main-col">
            <h3 style="font-size:15px">Recent Case Studies</h3>
            <p style="font-size:11.5px;color:#475569;margin-top:6px">Building performant web hooks, client libraries, and dynamic caching nodes for high-scale applications.</p>
        </div>
    </div>
</div>`,
        css: `.resp-portfolio-stage {
    background-color: #ffffff;
    padding: 16px;
}
.grid-container {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 12px;
}
.sidebar-col {
    background-color: #f8fafc;
    padding: 12px;
    border-radius: 6px;
    border: 1px solid #e2e8f0;
}
@media (max-width: 768px) {
    .grid-container {
        grid-template-columns: 1fr;
    }
}`
    },
    39: {
        id: 39,
        title: "Responsive College Site",
        module: 8,
        moduleName: "Media Queries",
        description: "Build a responsive landing page for a college which rearranges navigation, banner items, and news highlights across breakpoints.",
        requirements: [
            "Responsive layout framework.",
            "Display navigation header, banner details, and grid content."
        ],
        concepts: ["Media Breakpoints", "College Web templates", "Responsive Headers"],
        html: `<div class="college-demo">
    <header>
        <span style="font-weight:bold;font-size:13px">University of Science</span>
        <span style="font-size:11px">Menu</span>
    </header>
    <div class="sections-layout">
        <div class="content-col">
            <h3 style="font-size:14px;color:#1e3a8a">Admissions 2026 Open</h3>
            <p style="font-size:11px;margin-top:4px">Discover our state-of-the-art engineering courses and world-class research facilities.</p>
        </div>
        <div class="side-news">
            <h4 style="font-size:11px;color:#78350f">Events Calendar</h4>
            <p style="font-size:10px;margin-top:4px">Seminar: AI Ethics (June 30th)</p>
        </div>
    </div>
</div>`,
        css: `.college-demo {
    background-color: #f8fafc;
}
header {
    background: #0f172a;
    color: white;
    padding: 10px 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.sections-layout {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
}
.content-col { flex: 2; min-width: 180px; }
.side-news { flex: 1; min-width: 140px; background: white; padding: 10px; border: 1px solid #e2e8f0; }`
    },
    40: {
        id: 40,
        title: "Responsive Admin Dashboard",
        module: 8,
        moduleName: "Media Queries",
        description: "Create an admin grid layout that collapses the navigation sidebar panel on small device sizes to optimize workspace layouts.",
        requirements: [
            "Sidebar collapsible layout.",
            "Apply Media breakpoint query parameters."
        ],
        concepts: ["Media Queries", "Admin Layouts", "Responsive Navigation"],
        html: `<div class="admin-resp-demo">
    <div class="side-menu">Menu List</div>
    <div class="main-view">
        <h3 style="font-size:14px">Main Controller</h3>
        <p style="font-size:11.5px;color:#64748b">Adjust responsive views to toggle sidebar visibility.</p>
    </div>
</div>`,
        css: `.admin-resp-demo {
    height: 250px;
    display: grid;
    grid-template-columns: 100px 1fr;
}
.side-menu { background-color: #1e293b; color: white; padding: 12px; font-size:11px; }
.main-view { background-color: #f8fafc; padding: 16px; }
@media (max-width: 768px) {
    .admin-resp-demo { grid-template-columns: 1fr; }
    .side-menu { display: none; }
}`
    },

    // ==========================================
    // MODULE 9: Pseudo Classes & Elements
    // ==========================================
    41: {
        id: 41,
        title: "Navigation Links",
        module: 9,
        moduleName: "Pseudo Classes & Elements",
        description: "Apply distinct styles for navigation links depending on active user interactions: standard link, :hover, :active, and :visited.",
        requirements: [
            "Apply :hover styling.",
            "Apply :active styling.",
            "Apply :visited styling."
        ],
        concepts: ["Pseudo Classes", "Hover Selector", "Active Selector", "Visited Selector"],
        html: `<div class="nav-links-stage">
    <ul>
        <li><a href="#link-demo-1">Documentation</a></li>
        <li><a href="#link-demo-2">API Console</a></li>
    </ul>
</div>`,
        css: `.nav-links-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 180px;
}
ul { display: flex; gap: 16px; list-style: none; }
a { text-decoration: none; font-weight: bold; font-size: 13.5px; color: #4f46e5; transition: color 0.1s; }
a:hover { color: #f97316; }
a:active { color: #dc2626; }
a:visited { color: #6d28d9; }`
    },
    42: {
        id: 42,
        title: "Custom Buttons",
        module: 9,
        moduleName: "Pseudo Classes & Elements",
        description: "Create an animated button using ::before or ::after elements to generate sliding background fills when hovering.",
        requirements: [
            "Use ::before or ::after elements.",
            "Transition sliding effect dynamically."
        ],
        concepts: ["Pseudo Elements", "Before / After Selector", "Transitions"],
        html: `<div class="btn-custom-stage">
    <button class="custom-btn">Initiate Launch</button>
</div>`,
        css: `.btn-custom-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 180px;
}
.custom-btn {
    position: relative;
    padding: 10px 24px;
    background: transparent;
    color: #0f172a;
    border: 2px solid #0f172a;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    overflow: hidden;
    transition: color 0.25s;
    z-index: 1;
}
.custom-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background-color: #0f172a;
    transition: left 0.25s;
    z-index: -1;
}
.custom-btn:hover {
    color: white;
}
.custom-btn:hover::before {
    left: 0;
}`
    },
    43: {
        id: 43,
        title: "Style First Letter",
        module: 9,
        moduleName: "Pseudo Classes & Elements",
        description: "Style the drop-cap first letter of an article introduction paragraph dynamically utilizing the ::first-letter selector.",
        requirements: [
            "Drop-cap styling for the first letter.",
            "Use ::first-letter pseudo-element."
        ],
        concepts: ["Pseudo Elements", "First Letter Selector", "Typography"],
        html: `<div class="letter-stage">
    <p>Antigravity design models offer absolute control over CSS layouts. Programmers can leverage structural variables to build sleek, robust user interfaces without manual code repetition.</p>
</div>`,
        css: `.letter-stage {
    padding: 20px;
    max-width: 380px;
}
p::first-letter {
    font-family: Georgia, serif;
    font-size: 2.8rem;
    float: left;
    margin-right: 6px;
    margin-top: -3px;
    color: #f97316;
    font-weight: 800;
}`
    },
    44: {
        id: 44,
        title: "Style First Line",
        module: 9,
        moduleName: "Pseudo Classes & Elements",
        description: "Emphasize paragraph openings automatically using the ::first-line element, shifting weights and coloring.",
        requirements: [
            "Style first text lines.",
            "Use ::first-line pseudo-element selector."
        ],
        concepts: ["Pseudo Elements", "First Line Selector", "Visual Emphasis"],
        html: `<div class="line-stage">
    <p>IMPORTANT SYSTEM PROTOCOL NOTICE. All engineering consoles must perform credentials audits prior to accessing workspace branches. Non-compliance results in access revocation.</p>
</div>`,
        css: `.line-stage {
    padding: 20px;
    max-width: 380px;
}
p::first-line {
    font-weight: bold;
    color: #1e3a8a;
    font-size: 12.5px;
    text-transform: uppercase;
}`
    },
    45: {
        id: 45,
        title: "Custom Checkbox",
        module: 9,
        moduleName: "Pseudo Classes & Elements",
        description: "Design an accessible checkbox selector replacing the standard platform check box with custom check indicators using ::before and ::after elements.",
        requirements: [
            "Replace standard check indicators.",
            "Build checkboxes using pseudo-elements."
        ],
        concepts: ["Pseudo Elements", "Before / After Selector", "Checkbox Styling", "Form UI"],
        html: `<div class="checkbox-stage">
    <label class="checkbox-container">
        <input type="checkbox" checked />
        <span class="checkmark"></span>
        Accept Terms & Conditions
    </label>
</div>`,
        css: `.checkbox-stage {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 180px;
}
.checkbox-container {
    display: flex;
    align-items: center;
    cursor: pointer;
    font-size: 13.5px;
    user-select: none;
    gap: 10px;
}
.checkbox-container input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
    height: 0;
    width: 0;
}
.checkmark {
    position: relative;
    height: 18px;
    width: 18px;
    background-color: #cbd5e1;
    border-radius: 4px;
    transition: background-color 0.2s;
}
.checkbox-container input:checked ~ .checkmark {
    background-color: #3b82f6;
}
.checkmark::after {
    content: "";
    position: absolute;
    display: none;
    left: 6px;
    top: 3px;
    width: 4px;
    height: 8px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
}
.checkbox-container input:checked ~ .checkmark::after {
    display: block;
}`
    }
};

// ==========================================
// SHOWCASE CONTROLLER LOGIC
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const sidebar = document.getElementById("sidebar");
    const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
    const moduleHeaders = document.querySelectorAll(".module-header");
    const taskItems = document.querySelectorAll(".task-item");
    const currentModuleBadge = document.getElementById("current-module-badge");
    const currentTaskTitle = document.getElementById("current-task-title");
    const previewUrlBar = document.getElementById("preview-url-bar");
    const previewRoot = document.getElementById("preview-root");
    const viewportFrame = document.getElementById("viewport-frame");
    const vpButtons = document.querySelectorAll(".vp-btn");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanes = document.querySelectorAll(".tab-pane");

    // Task metadata elements
    const taskDescription = document.getElementById("task-description");
    const taskRequirementsList = document.getElementById("task-requirements-list");
    const taskConceptsTags = document.getElementById("task-concepts-tags");
    const htmlCodeBlock = document.getElementById("html-code-block");
    const cssCodeBlock = document.getElementById("css-code-block");

    // Copy Buttons
    const copyHtmlBtn = document.getElementById("copy-html-btn");
    const copyCssBtn = document.getElementById("copy-css-btn");

    // Active State variables
    let activeTaskId = 1;

    // Sidebar Toggle for smaller viewports
    if (sidebarToggleBtn) {
        sidebarToggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    // Close sidebar on item click for mobile
    const handleMobileSidebarClose = () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove("open");
        }
    };

    // Expand / Collapse Sidebar Modules
    moduleHeaders.forEach(header => {
        header.addEventListener("click", (e) => {
            const isExpanded = header.getAttribute("aria-expanded") === "true";
            header.setAttribute("aria-expanded", !isExpanded);
        });
    });

    // Viewport Resizing Event Handlers
    vpButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            vpButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const viewportType = btn.getAttribute("data-viewport");
            viewportFrame.setAttribute("data-viewport-size", viewportType);
        });
    });

    // Tab Selection Logic
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            tabButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const targetTab = btn.getAttribute("data-tab");
            tabPanes.forEach(pane => {
                pane.classList.remove("active");
                if (pane.id === `tab-pane-${targetTab}`) {
                    pane.classList.add("active");
                }
            });
        });
    });

    // Copy to Clipboard Helpers
    const copyToClipboard = (text, button) => {
        navigator.clipboard.writeText(text).then(() => {
            const originalText = button.innerHTML;
            button.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
            button.style.backgroundColor = "var(--accent-green)";
            button.style.borderColor = "var(--accent-green)";
            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.backgroundColor = "";
                button.style.borderColor = "";
            }, 1800);
        });
    };

    if (copyHtmlBtn) {
        copyHtmlBtn.addEventListener("click", () => {
            const task = tasksDatabase[activeTaskId];
            if (task) copyToClipboard(task.html, copyHtmlBtn);
        });
    }

    if (copyCssBtn) {
        copyCssBtn.addEventListener("click", () => {
            const task = tasksDatabase[activeTaskId];
            if (task) copyToClipboard(task.css, copyCssBtn);
        });
    }

    // HTML Escape Helper for visualizer code tags
    const escapeHTML = (html) => {
        return html
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    // Load Task Contents dynamically
    const loadTask = (taskId) => {
        const task = tasksDatabase[taskId];
        if (!task) return;

        activeTaskId = taskId;

        // Update Headers & Badge Info
        currentModuleBadge.textContent = `Module ${task.module}`;
        currentTaskTitle.textContent = `Task ${task.id}: ${task.title}`;
        previewUrlBar.textContent = `Live Preview — localhost:3000/module${task.module}/task${task.id}.html`;

        // Inject Task HTML inside preview
        // We namespace the preview using wrapper classes .task-X-wrapper to contain css styles
        previewRoot.className = `preview-content-area task-${task.id}-wrapper`;
        previewRoot.innerHTML = task.html;

        // Update Requirements Description & Lists
        taskDescription.textContent = task.description;
        
        taskRequirementsList.innerHTML = "";
        task.requirements.forEach(req => {
            const li = document.createElement("li");
            li.textContent = req;
            taskRequirementsList.appendChild(li);
        });

        // Update Concepts Covered Tags
        taskConceptsTags.innerHTML = "";
        task.concepts.forEach(concept => {
            const span = document.createElement("span");
            span.className = "concept-tag";
            span.textContent = concept;
            taskConceptsTags.appendChild(span);
        });

        // Render code visualizers
        htmlCodeBlock.innerHTML = escapeHTML(task.html);
        cssCodeBlock.innerHTML = escapeHTML(task.css);

        // Reset tab view to requirements
        tabButtons[0].click();
    };

    // Task Items Selection Event Handlers
    taskItems.forEach(item => {
        item.addEventListener("click", () => {
            taskItems.forEach(t => t.classList.remove("active"));
            item.classList.add("active");
            
            const taskId = parseInt(item.getAttribute("data-task"));
            loadTask(taskId);
            handleMobileSidebarClose();
        });
    });

    // Initialize with Task 1
    loadTask(1);
});
