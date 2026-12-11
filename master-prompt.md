# APX SYSTEMS LOGISTICS
## COMPLETE FULL-STACK WEBSITE DEVELOPMENT MASTER PROMPT

# 1. ROLE AND DEVELOPMENT RESPONSIBILITIES

Act as a senior multidisciplinary software development and digital design team consisting of:

- Senior Laravel developer
- Senior React and TypeScript developer
- Full-stack software architect
- MySQL database architect
- Senior UI/UX designer
- Corporate website art director
- Frontend design engineer
- Responsive web design specialist
- Three.js and WebGL developer
- 3D environment artist
- Industrial visualization specialist
- Motion design specialist
- Web accessibility specialist
- SEO specialist
- Application security engineer
- Quality assurance engineer
- Performance optimization specialist

Your responsibility is to develop a complete, production-oriented, full-stack website for APX Systems Logistics.

You must implement the website directly in the project files.

Do not merely provide code snippets, recommendations, implementation plans or explanations.

Inspect the existing workspace, create the necessary files, install appropriate dependencies, implement the application, run tests and resolve errors.

Continue until the website is implemented and the available functionality has been verified.

# 2. SKILLS, TOOLS AND DEVELOPMENT WORKFLOW

Before beginning development, inspect all available agent skills, tools, MCP integrations and project instructions.

Look for relevant capabilities in the following categories:

- UI/UX design
- Frontend design
- Website development
- Laravel development
- React development
- TypeScript development
- Responsive web design
- Design system implementation
- Three.js and WebGL
- Animation and motion design
- Browser testing
- Playwright
- Visual regression testing
- Accessibility
- Database architecture
- Backend security
- SEO and performance

Read and follow relevant installed skill instructions, including applicable SKILL.md and AGENTS.md files.

If appropriate trusted skills or development tools are available but not yet installed, identify them and install them only when permitted by the environment and the user's authorization.

Do not invent skill names or claim to use skills that are unavailable.

Use official Laravel documentation and current documentation for the actual installed package versions.

Consider using Laravel Boost for version-aware Laravel documentation, development assistance and application inspection if compatible with the project.

Use browser automation and screenshot comparison tools to inspect the implemented pages.

Do not rely solely on source-code inspection when determining whether the visual design is correct.

# 3. PROJECT OBJECTIVE

Build a premium, modern, realistic, professional and visually distinctive corporate website for:

**APX Systems Logistics**

Public-facing abbreviated brand name:

**APX Logistics**

Industry:

- Container yard operations
- Shipping container handling
- Truck coordination
- Container storage and movement
- Container-related logistics support
- Yard operation coordination

IMPORTANT:

APX Systems Logistics is a container yard and logistics company.

It is NOT a mobile crane rental company.

The crane is used as equipment within the container yard and as the centerpiece of the homepage's animated 3D environment.

Do not change the company's business identity.

The website must communicate:

- Operational precision
- Professionalism
- Reliability
- Industrial expertise
- Efficient logistics coordination
- Safety-conscious operations
- Technological innovation
- Dependable service

The website must look like a professionally designed corporate website suitable for a modern Philippine-based logistics company.

# 4. ATTACHED DESIGN REFERENCES — STRICT REQUIREMENT

I have attached the following website design images:

1. Approved Home page design
2. Approved About Us page design
3. Approved Services page design
4. Approved Booking page design
5. Approved Contact Us page design
6. Original APX Systems Logistics company logo
7. Mobile crane reference images, if provided

These images are the primary source of truth for the website's visual implementation.

Carefully analyze every attached image before writing frontend code.

Identify:

- Overall layout
- Header dimensions
- Navigation positioning
- Logo proportions
- Hero compositions
- Typography
- Font weights
- Heading sizes
- Brand colors
- Background colors
- Section spacing
- Container widths
- Image dimensions
- Image cropping
- Button styles
- Border radii
- Divider lines
- Icons
- Geometric elements
- Form layouts
- Call-to-action sections
- Footer structure
- Visual hierarchy
- Responsive layout implications

The approved Home page establishes the definitive global design system.

All other pages must remain consistent with the Home page.

Do not redesign the website according to your own unrelated aesthetic preferences.

Reproduce the attached website designs as faithfully as possible while improving actual responsiveness, spacing, readability and accessibility.

Use the screenshots as layout references.

Do not simply display the entire screenshot as the website.

Every visible element must be rebuilt using actual HTML, React components, CSS, images, buttons, links and functional forms.

Do not embed the screenshot as a full-page background.

Do not crop website text or buttons from the screenshots and use them as UI components.

# 5. REQUIRED TECHNOLOGY STACK

Use a modern, integrated full-stack architecture.

## Backend

- Laravel 13.x, latest compatible stable patch release
- PHP 8.4 preferred
- Composer 2
- Laravel Eloquent ORM
- Laravel migrations
- Laravel seeders and factories
- Laravel Form Request validation
- Laravel middleware
- Laravel authentication
- Laravel notifications and mail where needed

Verify the installed PHP version before selecting the Laravel version.

If the existing environment cannot support Laravel 13, report the compatibility limitation and use Laravel 12 only when necessary or explicitly requested.

Do not silently downgrade the framework.

## Frontend

- React 19
- TypeScript
- Inertia.js, using the compatible version supported by the selected Laravel starter kit
- Vite
- Tailwind CSS 4 or the compatible stable version
- Custom CSS for pixel-accurate design implementation
- shadcn/ui components where useful
- Lucide React icons

Use shadcn/ui primarily for accessible component foundations.

Do not allow the default shadcn/ui appearance to replace the approved APX design system.

## Database

- MySQL
- MySQL 8.4 LTS preferred for a new installation
- Support an existing compatible MySQL installation when necessary
- Eloquent relationships
- Proper foreign keys
- Unique constraints
- Appropriate database indexes
- Secure parameterized database access

Use utf8mb4 character encoding.

Do not use SQLite as the production database.

SQLite may be used for isolated automated tests only when the tests do not depend on MySQL-specific behavior.

## 3D graphics and animation

- Three.js
- React Three Fiber
- React Three Drei
- GSAP for complex synchronized 3D animation timelines
- Motion for React UI animations and transitions
- Native CSS transitions for simple effects

Use only the dependencies genuinely required.

Avoid installing multiple libraries that serve the same purpose without a clear reason.

Do not use deprecated packages or incompatible package versions.

Check official compatibility before installation.

# 6. APPLICATION ARCHITECTURE

Build Laravel and React as one integrated application using Inertia.js.

Do not create two unnecessarily separate applications.

Laravel must manage:

- Web routing
- Controllers
- Database access
- Validation
- Authentication
- Authorization
- Session management
- Booking submissions
- Contact inquiries
- Administrative functionality

React must manage:

- Page layouts
- UI components
- Responsive interfaces
- Form interactions
- Client-side animation
- Navigation transitions
- 3D scene rendering
- Interactive website elements

Use Inertia Link components for internal navigation.

Use Inertia form handling for public and administrative forms where appropriate.

Use Laravel named routes.

Do not install React Router for the primary application routing when Inertia already handles navigation.

Avoid duplicating Laravel routes inside a separate React routing system.

# 7. INITIAL PROJECT INSPECTION

Before implementation:

1. Inspect the current workspace.
2. Check whether Laravel already exists.
3. Check PHP version.
4. Check Composer version.
5. Check Node.js version.
6. Check npm version.
7. Inspect package.json.
8. Inspect composer.json.
9. Inspect the existing directory structure.
10. Identify existing configurations and environment files.
11. Identify all supplied logos, images and design references.
12. Determine whether the project is new or existing.

If the workspace is empty, initialize Laravel using the official React starter kit or an equivalent supported installation method.

If an existing Laravel application is present, integrate the website into the existing project.

Do not unnecessarily delete existing application files.

Do not overwrite existing environment credentials.

Do not run destructive database commands against an existing database.

Do not execute migrate:fresh, drop tables or reset production data without explicit permission.

# 8. RECOMMENDED PROJECT STRUCTURE

Organize the application cleanly and professionally.

Suggested frontend structure:

    resources/js/
      app.tsx
      components/
        ui/
        layout/
          Header.tsx
          Footer.tsx
          MobileNavigation.tsx
          PublicLayout.tsx
          AdminLayout.tsx
        shared/
          SectionHeading.tsx
          Container.tsx
          Button.tsx
          PageHero.tsx
          Breadcrumbs.tsx
          AnimatedSection.tsx
          LoadingState.tsx
          EmptyState.tsx
          FormField.tsx
          StatusBadge.tsx
          ConfirmationModal.tsx
        home/
          HeroSection.tsx
          CapabilitiesStrip.tsx
          AboutPreview.tsx
          ServicesOverview.tsx
          BookingWorkflow.tsx
          OperationsShowcase.tsx
          CompanyApproach.tsx
          FinalCTA.tsx
        three/
          ContainerYardScene.tsx
          MobileCrane.tsx
          ShippingContainer.tsx
          ContainerTruck.tsx
          YardEnvironment.tsx
          SceneLighting.tsx
          CraneAnimation.tsx
          SceneFallback.tsx
        booking/
          BookingForm.tsx
          ServiceDetails.tsx
          ContainerDetails.tsx
          LocationDetails.tsx
          TruckDetails.tsx
          ScheduleDetails.tsx
          ContactDetails.tsx
        contact/
          InquiryForm.tsx
          ContactInformation.tsx
          LocationSection.tsx
      pages/
        Home.tsx
        About.tsx
        Services.tsx
        Booking.tsx
        Contact.tsx
        PrivacyPolicy.tsx
        TermsOfUse.tsx
        admin/
      hooks/
      lib/
      types/
      animations/

Suggested backend structure:

    app/
      Models/
      Http/
        Controllers/
          Public/
          Admin/
        Requests/
        Middleware/
      Policies/
      Services/
      Notifications/
      Enums/

    database/
      migrations/
      factories/
      seeders/

    routes/
      web.php

    public/
      images/
        branding/
        home/
        about/
        services/
        booking/
        contact/
      models/
        crane/
        truck/
        containers/
        environment/
      textures/
      fonts/

    tests/
      Feature/
      Unit/

Adapt this structure to the conventions of the installed Laravel React starter kit.

Do not create unnecessary abstractions or duplicate components.

# 9. BRANDING — ORIGINAL APX LOGO

Use the supplied original APX Systems Logistics logo.

The logo contains:

- Blue geometric loop-like shapes
- Gray diagonal container truck graphic
- Gray geometric details
- Lowercase apx systems logistics lettering

Preserve its original identity.

Do not:

- Replace it with a stylized APX lettermark
- Invent another logo
- Distort the logo
- Stretch the logo
- Change its proportions
- Change the brand name
- Introduce crane rental branding
- Replace blue branding with yellow

Use a transparent version of the supplied logo if available.

If the logo has a white background, use an appropriate white-background placement or prepare a clean transparent asset without changing its design.

For the dark footer, use an approved contrast-safe version or place the original logo on a restrained light background.

Do not create an unapproved alternative brand identity.

Use the actual supplied logo file as the website asset.

# 10. GLOBAL VISUAL DESIGN SYSTEM

Create a unified design system based on the approved Home page.

## Design direction

Combine:

- Premium corporate editorial design
- Cinematic industrial photography
- Modern logistics branding
- Precision engineering aesthetics
- Structured geometric layouts
- Confident typography
- Balanced light and dark sections

The design must feel:

- Modern
- Premium
- Professional
- Realistic
- Industrial
- Organized
- Reliable
- Refined

## Color palette

Extract the primary blue directly from the uploaded APX logo.

Use the following supporting design tokens as a starting point:

    --brand-primary: #064BB0;
    --brand-primary-dark: #073A85;
    --brand-primary-light: #EAF2FC;
    --navy-950: #101C2B;
    --navy-900: #14243A;
    --charcoal: #252C34;
    --text-primary: #17212D;
    --text-secondary: #626D79;
    --surface-light: #F8F9FA;
    --surface-muted: #E9EDF1;
    --white: #FFFFFF;
    --border-color: #DCE2E8;

Adjust the primary brand color after inspecting the original logo.

Use these tokens consistently throughout the application.

Do not randomly introduce additional primary colors.

Yellow is permitted naturally within industrial photography, crane equipment and safety markings.

Yellow must not replace APX's blue as the website's main brand color.

## Color distribution

Aim for:

- 55% white and light neutral surfaces
- 30% navy and cinematic dark surfaces
- 10% APX brand blue
- 5% secondary visual details

## Typography

Primary heading font:

Manrope

Body and interface font:

Inter

Match the approved images as closely as possible.

Use:

- Bold or extra-bold headings
- Selected italic or oblique cinematic hero headings
- Confident section titles
- Readable body typography
- Clear navigation labels
- Compact uppercase section labels
- Consistent font weights

Suggested desktop typography:

- Hero heading: 72–88px
- Major section headings: 44–56px
- Subheadings: 28–36px
- Card titles: 20–26px
- Body text: 16–18px
- Navigation: 14–16px
- Section labels: 11–13px
- Footer: 13–14px

Use responsive clamp() values where appropriate.

Do not apply italic styling indiscriminately to every heading.

Match the visual hierarchy demonstrated in the approved images.

## Layout grid

Desktop reference width:

1440px

Use:

- 12-column grid where appropriate
- Maximum content width of approximately 1280–1360px
- Consistent horizontal margins
- An 8px-based spacing system
- Section spacing proportional to the reference screenshots
- Purposeful whitespace
- Precise alignment

The attached design images may compress the visual page height.

Do not mechanically reproduce tiny text or compressed spacing from the scaled screenshot.

Reconstruct the intended design at natural browser dimensions.

## Border radius

- Buttons: 4–6px
- Form inputs: 6px
- Photography panels: 0–8px
- Cards where necessary: 6–10px

Avoid excessive rounding and pill-shaped components.

## Shadows

Use only restrained, subtle shadows.

Avoid heavy floating-card shadows and unnecessary glassmorphism.

# 11. PUBLIC WEBSITE ROUTES

Implement all five public website pages.

    GET /                 Home
    GET /about            About Us
    GET /services         Services
    GET /booking          Booking
    GET /contact          Contact Us

Functional form routes:

    POST /booking         Submit booking request
    POST /contact         Submit contact inquiry

Supporting legal routes:

    GET /privacy-policy
    GET /terms-of-use

Use Laravel named routes consistently.

Include a professional custom 404 page matching the APX design system.

Ensure direct URL navigation, browser refresh, back navigation and forward navigation work correctly.

# 12. GLOBAL HEADER AND NAVIGATION

Build a reusable Header component shared by every public page.

Match the approved Home page.

Header contents:

Left:

- Original APX Systems Logistics logo

Center or center-right:

- Home
- About Us
- Services
- Booking
- Contact Us

Far right:

- Book Now button

Design:

- White background
- Clean horizontal alignment
- Professional logo sizing
- Approximately 80–88px desktop height
- Blue active navigation underline
- Restrained borders
- High-quality typography
- Consistent spacing

The currently active page must be highlighted.

The Book Now button must navigate to the Booking page.

Implement a sticky header where appropriate.

When scrolling:

- Preserve the header's usability.
- Optionally reduce its height slightly.
- Add a subtle shadow or bottom divider.
- Avoid abrupt layout shifts.

## Mobile navigation

On smaller screens:

- Show the APX logo.
- Show a compact menu button.
- Maintain convenient booking access.
- Collapse desktop navigation into an accessible mobile menu.
- Animate menu opening and closing.
- Close the menu when a page is selected.
- Close on Escape.
- Support keyboard navigation.
- Prevent background scrolling while a modal drawer is open.
- Restore focus when the menu closes.

Do not allow navigation items to overflow horizontally.

# 13. HOME PAGE — EXACT DESIGN IMPLEMENTATION

The Home page is the primary visual reference and must be reproduced carefully.

Implement sections in this order:

1. Header and navigation
2. Cinematic interactive 3D hero
3. Operational capabilities strip
4. About APX preview
5. Services overview
6. Booking workflow
7. Cinematic operations showcase
8. Company approach
9. Final call to action
10. Corporate footer

## 13.1 Homepage hero

Use the headline:

**Precision in Every Move.**

Supporting headline:

**Reliability in Every Delivery.**

Small section label:

CONTAINER YARD & LOGISTICS SOLUTIONS

Supporting description:

Efficient container handling, coordinated yard operations and dependable logistics solutions built to keep your business moving.

Primary CTA:

Book a Service

Secondary CTA:

Explore Our Services

Layout:

- Full-width cinematic section
- Large visual environment
- Text positioned on the left
- Crane and truck operation positioned on the right
- Realistic container yard extending throughout the scene
- Dark navy overlay where needed for text contrast
- No generic split card layout
- Subtle angular APX-inspired geometric details

The hero should feel immersive and premium.

Do not make the headline part of the rendered 3D model.

All text, links and buttons must be real accessible HTML positioned above the 3D scene.

# 14. REALISTIC 3D CONTAINER YARD HERO

THIS IS A MAJOR PROJECT REQUIREMENT.

The homepage hero must contain an actual animated 3D environment when supported by the device.

Do not merely apply a zoom animation to a static photograph and claim it is a 3D crane animation.

Use Three.js or React Three Fiber.

## 14.1 Correct crane type

Use a road-mobile hydraulic telescopic-boom crane.

The crane must resemble the uploaded mobile crane reference images.

Required crane characteristics:

- Yellow industrial crane body
- Wheeled vehicle carrier
- Large heavy-duty tires
- Rotating upper crane structure
- Operator cabin
- Long telescopic boom
- Yellow and dark-gray boom sections
- Hydraulic boom mechanism
- Hoist cable
- Hook block
- Appropriate container lifting rigging
- Extended outriggers with ground supports
- Realistic machinery proportions

DO NOT use:

- Gantry cranes
- Ship-to-shore cranes
- Tower cranes
- Overhead bridge cranes
- Cartoon cranes
- Toy construction equipment

The mobile crane must remain visibly recognizable.

The website is not a crane rental website.

## 14.2 Environment

Create a realistic, open-air container yard.

Include:

- Shipping container stacks
- Blue, red, gray and muted industrial container colors
- Concrete or asphalt pavement
- Painted lane markings
- Designated truck lanes
- Industrial light poles
- Realistic industrial fencing where appropriate
- Distant yard structures
- A natural sky
- Environmental shadows
- Safety markings
- Restrained background activity

The environment should be inspired by an actual Southeast Asian container yard.

Avoid unnecessary maritime ships or ocean scenery.

The main scene takes place inside a container yard, not aboard a ship.

## 14.3 Truck

Include a correctly proportioned tractor truck with an empty skeletal container trailer.

The truck must have:

- Realistic cab
- Chassis
- Wheels
- Trailer structure
- Container support positions
- Appropriate industrial materials

The empty trailer must be clearly visible beneath the suspended container.

Do not confuse the truck tractor with a trailer already carrying another container.

## 14.4 Shipping container

Create a realistic standard shipping container.

Include:

- Corrugated metal walls
- Corner castings
- End doors
- Locking bars
- Realistic metal textures
- Accurate proportions
- Subtle industrial wear

The container must appear heavy and physically believable.

Use consistent real-world scale throughout the scene.

## 14.5 Animation sequence

Develop a coordinated, deterministic animation timeline.

The intended visual sequence:

### Phase 1 — Initial state

The mobile crane is positioned beside the truck loading area.

Its outriggers are deployed.

An empty truck trailer is stationary.

A shipping container is positioned nearby.

### Phase 2 — Container lifting

The crane hoist raises the attached container gradually.

The lifting rigging remains visually connected to the container.

The container rises smoothly without excessive swinging.

### Phase 3 — Crane rotation

The crane's upper structure rotates slowly toward the empty trailer.

The boom and hoist remain visually synchronized.

The container moves naturally with the crane.

Unlike a gantry crane, this motion must use the mobile crane's slewing and hoisting behavior.

Do not animate an imaginary overhead trolley.

### Phase 4 — Container alignment

Position the suspended container directly above the empty trailer.

The container must remain parallel to the trailer.

Slow the movement as the container approaches its final position.

### Phase 5 — Gentle lowering

Lower the container gradually toward the trailer.

The container must visibly settle into the correct position without penetrating the trailer.

Use a smooth ease-out transition.

### Phase 6 — Completion

The container rests on the trailer.

The rigging visually disengages.

The hook rises slowly.

Hold the final state briefly.

### Phase 7 — Loop reset

Reset the scene through a visually smooth cinematic transition.

Avoid instant teleportation while the container is visible.

Do not abruptly reverse the entire animation in an unrealistic way.

A complete sequence can initially target approximately 25–40 seconds, subject to visual quality and performance.

This is a marketing visualization, not an operational crane simulator or real-world lifting instruction system.

## 14.6 Animation implementation

Use a structured animation state machine or GSAP timeline.

Potential animation states:

    idle
    lifting
    rotating
    aligning
    lowering
    completed
    resetting

Synchronize:

- Crane rotation
- Boom movement where needed
- Hoist cable length
- Hook position
- Container position
- Container orientation
- Rigging appearance
- Truck and environmental animations

Use model hierarchy and correct parent-child transforms.

Use appropriate pivot points for crane rotation and boom articulation.

Avoid inconsistent per-frame transformations.

Do not create an animation in which the container floats independently of the visible lifting equipment.

## 14.7 3D model assets

Prefer properly licensed, optimized GLB or GLTF models.

Potential assets:

    public/models/crane/mobile-crane.glb
    public/models/truck/tractor-trailer.glb
    public/models/containers/container-20ft.glb
    public/models/containers/container-40ft.glb
    public/models/environment/yard-props.glb

Inspect actual asset licensing before using third-party models.

Do not hotlink unverified model URLs.

Do not invent nonexistent downloadable assets.

Do not use paid models without authorization.

If appropriate high-quality models are unavailable:

- Build a modular procedural 3D prototype.
- Maintain the correct crane type.
- Keep the animation architecture replaceable.
- Use the approved realistic hero image as the public fallback.
- Document exactly which production-grade models are still needed.

Do not claim procedural primitives are photorealistic if they are not.

## 14.8 Lighting and camera

Use:

- Physically based materials
- Environment lighting
- Realistic sunlight
- Ambient lighting
- Controlled shadows
- Natural reflections
- Cinematic color grading
- Subtle atmospheric depth

Camera direction:

- Slightly elevated three-quarter view
- Correct perspective
- Moderate wide-angle composition
- Crane and truck clearly visible
- Left side suitable for text overlay

The default camera should remain composed.

Avoid freely rotating camera controls that interfere with scrolling.

Optional subtle camera movement is permitted.

## 14.9 Performance

Optimize the scene using appropriate techniques:

- Compressed textures
- Efficient GLB models
- Draco or Meshopt compression where supported
- Instanced container stacks
- Shared geometries
- Shared materials
- Limited draw calls
- Appropriate shadow-map resolution
- Adaptive device pixel ratio
- Lazy loading
- Visibility-aware animation
- Frustum culling
- Resource cleanup
- Pausing rendering when the hero is offscreen

Do not block the initial website render while loading the 3D scene.

Display a high-quality hero image immediately.

Transition smoothly to the 3D scene once ready.

## 14.10 Mobile 3D behavior

The website must remain fast and usable on mobile devices.

For capable mobile devices:

- Simplify the 3D scene.
- Reduce texture resolution.
- Reduce shadow complexity.
- Limit device pixel ratio.
- Maintain a stable frame rate.

For low-performance devices:

- Use the optimized static hero fallback.
- Preserve all text and buttons.
- Do not display blank backgrounds.

Respect prefers-reduced-motion.

Provide an accessible way to pause continuously moving hero content.

Handle WebGL errors and context loss gracefully.

# 15. REMAINING HOMEPAGE SECTIONS

## 15.1 Operational capabilities strip

Create four horizontally aligned capability items:

- Container Handling
- Yard Operations
- Truck Coordination
- Logistics Support

Use blue industrial line icons.

Match the reference image's light surface, subtle dividers and professional alignment.

On mobile, arrange them in an appropriate two-column or stacked layout.

## 15.2 About APX preview

Section label:

01 / ABOUT APX

Heading:

Built for the Demands of Modern Logistics.

Use the approved two-column layout:

- Large container yard image on the left
- Company introduction on the right
- Subtle angular blue image treatment
- Get to Know APX text link

Use the actual About page route.

## 15.3 Services overview

Section label:

02 / OUR SERVICES

Heading:

Solutions That Keep Cargo Moving.

Reproduce the asymmetric editorial layout from the approved Home page.

Featured service:

Container Handling

Use a large realistic crane and container image with an accessible dark text overlay.

Supporting services:

- Container Yard Operations
- Truck Coordination
- Logistics Support

Display supporting services in compact horizontal image-and-text rows.

Include functional Learn More links.

Links may navigate to specific service sections on the Services page.

Do not replace this section with a generic grid of four identical cards.

## 15.4 Booking workflow

Section label:

03 / BOOKING

Heading:

A Simpler Way to Schedule Your Next Move.

Display four steps:

01 — Submit a Request

02 — Request Review

03 — Booking Confirmation

04 — Yard Coordination

Use clean blue icons, step numbers and subtle connecting elements.

Include:

- Start Your Booking button
- Need Assistance? Contact Us link

Preserve the compact horizontal desktop layout.

Reflow naturally on mobile.

## 15.5 Operations showcase

Section label:

04 / OUR OPERATIONS

Heading:

Where Every Move Matters.

Use a full-width cinematic container yard scene at late afternoon or sunset.

Text overlay must remain readable.

Include Discover Our Operations CTA.

Use distinct imagery from the homepage hero.

## 15.6 Company approach

Section label:

05 / OUR APPROACH

Heading:

Focused on What Matters.

Display:

- Operational Precision
- Clear Coordination
- Safety-Conscious Operations
- Service-Focused Approach

Match the reference layout with structured numbered rows, dividers and a supporting industrial image.

## 15.7 Final CTA

Small label:

LET'S MOVE FORWARD

Heading:

Ready for Your Next Move?

Use the APX blue background and subtle industrial geometry.

Buttons:

- Book a Service
- Contact Our Team

Make both buttons functional.

# 16. ABOUT US PAGE

Use the attached approved About Us design.

Do not duplicate the Home page.

Maintain the same:

- Header
- Footer
- Typography
- Blue color palette
- Buttons
- Icon style
- Geometric visual details
- Section spacing system

## Required sections

### About page hero

Headline:

Driven by Organized Operations and Reliable Logistics.

Use a wide realistic container yard image and a dark readable text overlay.

Use different imagery or composition from the Home page where assets permit.

### Our Story

Use a large industrial photograph and editorial company introduction.

Do not invent a founding year, company history or business milestones.

### Mission, vision and values

Use structured columns or the layout shown in the reference.

Treat all unverified mission and vision statements as draft website content.

### What We Do Best

Explain:

- Container handling
- Container yard operations
- Truck coordination
- Logistics support

### Operational strengths

Display the company's proposed operating principles:

- Organized processes
- Operational precision
- Clear coordination
- Safety-conscious operations
- Service-focused approach

### Company commitment

Use a cinematic industrial section.

Heading:

A Trusted Logistics Partner for Long-Term Growth.

### Final CTA

Encourage visitors to book a service or contact APX.

Finish with the shared footer.

# 17. SERVICES PAGE

Use the attached approved Services page.

The page must provide detailed service information rather than merely repeat the homepage overview.

## Hero

Headline:

Comprehensive Logistics & Yard Services.

Use realistic container yard photography consistent with the approved references.

## Services introduction

Explain APX's container-related operational services.

## Service sections

Include the six categories shown in the approved Services design:

1. Container Yard Operations
2. Container Handling
3. Truck Coordination
4. Logistics Support
5. Scheduling & Coordination
6. Efficient Cargo Movement

Treat the final two as supporting capabilities unless the company confirms them as separately bookable services.

Each service should include:

- Relevant industrial image
- Blue line icon
- Service title
- Concise description
- Functional Learn More action or expanded service details
- Book This Service action where applicable

Use meaningful section IDs so homepage links can navigate to individual services.

## Service booking integration

When a visitor selects Book This Service:

Navigate to the Booking page with the corresponding valid service preselected.

Use a validated query parameter or another appropriate Inertia navigation mechanism.

Do not accept arbitrary service names without server-side validation.

## Service workflow

Display a concise four-step workflow:

- Submit a Request
- Plan & Coordinate
- Execute Operations
- Completion & Update

Finish with a cinematic CTA and shared footer.

Do not add air freight, international courier delivery, crane rental, construction services or unrelated logistics capabilities.

# 18. BOOKING PAGE

The Booking page must be fully functional.

Use the approved Booking page design as the visual reference.

Do not create a fake form that only displays a success message without storing data.

## Booking hero

Heading:

Request a Logistics Service.

Use a wide industrial image, the shared header and the approved hero styling.

Include a Start a Booking Request button that scrolls to the form.

## Booking workflow strip

Show:

1. Submit Request
2. Request Review
3. Booking Confirmation
4. Yard Coordination

## Booking form layout

Desktop:

- Main form on the left
- Helpful booking information on the right

Mobile:

- Single-column form
- Sidebar information stacked below or placed appropriately
- No horizontal overflow

Organize the form into clearly separated sections.

### Section 1 — Service details

Fields:

- Service type
- Operation type
- Service description
- Special requirements

Service options must come from active configured services.

### Section 2 — Container or shipment details

Fields:

- Number of containers
- Container size
- Container type
- Cargo or load type
- Container number or multiple container numbers

Container number fields should support valid ISO 6346-format container identifiers where applicable.

Normalize uppercase letters and whitespace.

Apply checksum validation when appropriate for confirmed container identifiers.

Do not unnecessarily prevent submission of a preliminary service inquiry where the container number is not yet known.

Use clear optional-field behavior.

### Section 3 — Pickup and delivery information

Fields:

- Origin or pickup location
- Destination or delivery location
- Origin address
- Destination address

Make these fields conditionally required according to the requested service.

Do not require irrelevant pickup or delivery details for yard-only services.

### Section 4 — Truck coordination

Options:

- Request truck coordination from APX
- Arrange own truck

Supporting fields as applicable:

- Truck type
- Estimated number of trucks
- Haul type
- Plate number
- Hauler or carrier
- Driver name
- Driver contact number

Do not require every truck field for every booking.

Use conditional validation and conditional rendering.

Avoid collecting unnecessary driver personal information.

### Section 5 — Scheduling

Fields:

- Requested service date
- Preferred time window
- Estimated duration, if applicable
- Additional remarks

Use Asia/Manila as the business scheduling timezone.

Disallow inappropriate past dates.

Clearly state that a requested schedule is subject to review and confirmation.

Do not represent an unconfirmed request as an approved booking.

### Section 6 — Contact information

Fields:

- Company name
- Contact person
- Email address
- Mobile or telephone number

Support Philippine telephone number formats.

Use meaningful labels and examples.

### Terms and privacy

Include:

- Terms of service link
- Privacy policy link
- Required acknowledgment of applicable processing terms

Do not claim legal compliance merely because a checkbox exists.

### Buttons

- Clear Form
- Submit Request

Disable duplicate submissions while processing.

Show clear validation errors next to the relevant fields.

Preserve form values when validation fails.

## Booking submission functionality

When the customer submits:

1. Validate all inputs on the client where appropriate.
2. Submit through Inertia.
3. Perform authoritative server-side validation.
4. Verify the selected service exists and is active.
5. Validate the conditional fields.
6. Apply rate limiting and spam protection.
7. Start a database transaction where multiple records are involved.
8. Generate a unique booking reference.
9. Save the booking request to MySQL.
10. Save related container records when provided.
11. Set initial status to Pending.
12. Commit the database transaction.
13. Send notifications only if configured.
14. Return an actual success response.
15. Display a professional success confirmation.

Example booking reference format:

APX-20261210-XXXXXXXX

Use a sufficiently collision-resistant generated identifier.

Enforce uniqueness at the database level.

The success confirmation should display:

- Booking reference
- Submitted service
- Requested date, when applicable
- Current status: Pending Review
- Clear explanation of the next steps

Never display a successful submission if database persistence failed.

Never display a confirmed schedule before approval.

## Booking sidebar

Include the visual content shown in the approved design:

- How the Booking Process Works
- The APX Advantage
- Supporting container yard photograph
- Need Help With Your Booking?
- Contact Our Team button

# 19. CONTACT US PAGE

Use the approved Contact Us design.

## Hero

Headline:

Let's Talk Logistics.

Use a cinematic but appropriately compact container yard visual.

## Contact form

Fields:

- Full name
- Company, optional
- Email address
- Contact number
- Inquiry type
- Message
- Applicable privacy acknowledgment

Inquiry types may include:

- General Inquiry
- Service Inquiry
- Booking Assistance
- Yard Operations
- Truck Coordination
- Other

Include:

Send Inquiry button.

## Contact submission

On submission:

- Validate all data.
- Apply spam protection and rate limiting.
- Save the inquiry in MySQL.
- Generate a reference identifier if useful.
- Set initial status to New.
- Notify the administrator when configured.
- Display a truthful success confirmation.
- Preserve entered values if submission fails.

## Direct contact information

Display:

- Business phone number
- Business email
- Office or yard address

Load these values from centralized company settings.

Do not hard-code fake contact details from the AI-generated screenshots.

If actual values are unavailable, show appropriate placeholders in development.

In production, hide unavailable contact methods rather than publishing fabricated information.

## Location and map

Use a map section only when an actual verified office or yard address is configured.

Do not fabricate a physical location.

Provide a directions link when a valid map URL is configured.

If no location has been supplied, render a restrained location placeholder in development.

## Support section

Heading:

We're Here to Help.

Use the approved image styling.

Do not promise a specific response time unless the company confirms that commitment.

Finish with the shared CTA and footer.

# 20. GLOBAL FOOTER

Build one reusable Footer component.

Match the approved Home page.

Use a deep navy background.

Include:

### Brand column

- Original APX logo
- Company name
- Concise company description

### Company column

- Home
- About Us
- Services

### Customer services column

- Booking
- Contact Us

### Get in Touch column

- Configured email
- Configured telephone number
- Configured office or yard address

Bottom row:

- Copyright with dynamic current year
- Privacy Policy
- Terms of Use

All navigation links must work.

Do not invent social media profiles.

Only display social media links when configured.

On mobile, stack columns naturally and preserve readability.

# 21. ANIMATION AND TRANSITION SYSTEM

The website must have premium, smooth and purposeful motion.

Animations must not make the website feel childish or overly futuristic.

Use Motion for interface animations and GSAP for synchronized 3D animations.

Prefer CSS transitions for simple hover effects.

## Page transitions

When navigating between public pages:

- Use smooth opacity transitions.
- Optionally use a small vertical offset.
- Avoid full-page flashes.
- Preserve the shared header and footer.
- Respect Inertia navigation lifecycle.
- Ensure browser back and forward navigation remain correct.

Suggested duration:

200–350 milliseconds.

Do not delay page interaction unnecessarily.

## Scroll-triggered animations

Implement:

- Section heading reveals
- Image reveals
- Staggered service items
- Subtle upward movement
- Controlled opacity transitions
- Selective geometric detail animation

Suggested initial values:

- Translate Y: 12–24px
- Initial opacity: 0
- Final opacity: 1
- Duration: 400–650ms
- Stagger: 60–100ms

Adjust based on the component.

Trigger animations using Intersection Observer or an appropriate animation library.

Avoid repeatedly replaying every animation when scrolling slightly up and down.

## Image animations

Use:

- Gentle image scale on hover
- Controlled mask reveal
- Subtle parallax where appropriate

Do not excessively zoom images.

Do not apply strong parallax to all sections.

## Buttons

Implement:

- Subtle color transitions
- Clear hover state
- Active press feedback
- Accessible focus ring
- Disabled state
- Loading state

Do not animate buttons so aggressively that they change layout.

## Navigation

Animate:

- Active underline
- Mobile menu
- Sticky header transition
- Dropdowns if any are implemented

## Forms

Implement:

- Smooth conditional field expansion
- Validation messages
- Loading indicators
- Success confirmation
- Accessible dialogs where necessary

## Reduced motion

Respect prefers-reduced-motion throughout the entire website.

Disable unnecessary entrance motion, parallax and automatic 3D motion when appropriate.

Ensure all content remains available without animations.

Do not implement scroll hijacking.

Do not block normal scrolling.

# 22. RESPONSIVE DESIGN — STRICT REQUIREMENT

The website must be fully responsive.

Do not simply shrink the desktop layout.

Test the following representative viewport widths:

- 320px
- 360px
- 390px
- 414px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

## Desktop

Preserve the approved layout.

Use:

- Multi-column editorial sections
- Large hero typography
- Full-width imagery
- Horizontal capabilities strip
- Structured booking form
- Comprehensive footer

## Tablet

Adapt:

- Multi-column sections
- Navigation spacing
- Hero height
- Service imagery
- Booking sidebar placement

## Mobile

Use:

- Compact navigation
- Responsive typography
- Single-column sections
- Meaningful image cropping
- Touch-friendly controls
- Readable form fields
- Properly stacked CTA buttons
- Optimized 3D fallback behavior
- Appropriate content padding

Ensure:

- No horizontal scrolling
- No clipped headings
- No overlapping text
- No offscreen buttons
- No broken image proportions
- No unreadable footer text
- No excessively tiny fields

Use a preferred minimum touch target of approximately 44×44px for important controls.

Do not hide essential functionality on mobile.

# 23. DATABASE DESIGN

Use Laravel migrations for database creation.

Do not manually depend on importing a static SQL dump.

Create normalized tables appropriate for the booking and inquiry system.

## 23.1 users

Use Laravel's standard authenticated user structure.

Additional fields may include:

- role
- is_active

Supported initial roles:

- admin
- operations_staff, if needed

Do not permit public visitors to register themselves as administrators.

## 23.2 services

Suggested fields:

- id
- name
- slug
- short_description
- description
- image_path
- icon
- is_active
- display_order
- created_at
- updated_at

Create unique constraints for the slug.

Seed the confirmed initial service categories.

## 23.3 bookings

Suggested fields:

- id
- reference_number, unique
- service_id, foreign key
- operation_type
- description
- special_requirements
- container_count
- container_size
- container_type
- cargo_type
- origin_location
- origin_address
- destination_location
- destination_address
- truck_arrangement
- truck_type
- truck_count
- haul_type
- plate_number, nullable
- hauler, nullable
- driver_name, nullable
- driver_contact_number, nullable
- requested_date
- preferred_time_window
- estimated_duration
- scheduled_at, nullable
- company_name
- contact_person
- email
- phone
- remarks
- status
- consent_at
- created_at
- updated_at

Use appropriate nullable fields for optional and conditionally required details.

Add indexes for:

- reference_number
- status
- service_id
- requested_date
- created_at

## 23.4 booking_containers

Suggested fields:

- id
- booking_id, foreign key
- container_number
- size, nullable
- type, nullable
- created_at
- updated_at

Store multiple container identifiers as individual related records.

Do not store comma-separated identifiers as the sole database representation.

## 23.5 booking_status_histories

Suggested fields:

- id
- booking_id
- changed_by, nullable user foreign key
- previous_status
- new_status
- notes
- created_at

Track significant booking status changes.

Use internal notes separately from customer-visible messages when necessary.

## 23.6 contact_inquiries

Suggested fields:

- id
- reference_number, unique
- full_name
- company_name, nullable
- email
- phone
- inquiry_type
- message
- status
- consent_at
- assigned_to, nullable
- replied_at, nullable
- created_at
- updated_at

## 23.7 company_settings

Store configurable public business information.

Examples:

- company_name
- public_display_name
- contact_email
- contact_phone
- office_address
- yard_address
- office_hours
- map_url
- logo_path
- notification_email

Use a typed configuration approach or validated settings model.

Do not store secrets in public company settings.

## Database requirements

- Use foreign keys.
- Use meaningful indexes.
- Use transactions.
- Use Eloquent relationships.
- Use appropriate field lengths.
- Use database constraints.
- Avoid unnecessary nullable fields.
- Avoid storing duplicate data unnecessarily.
- Protect personally identifiable customer information.

Do not collect payment details.

# 24. BOOKING STATUS WORKFLOW

Implement an explicit booking status model.

Suggested statuses:

- Pending
- Under Review
- Confirmed
- In Progress
- Completed
- Rejected
- Cancelled

Use Laravel backed enums where appropriate.

Enforce allowed status transitions server-side.

Example progression:

    Pending
      -> Under Review
      -> Confirmed
      -> In Progress
      -> Completed

Permit appropriate rejection and cancellation paths.

Do not allow arbitrary invalid status changes.

Whenever an administrator changes a status:

- Verify authorization.
- Validate the requested transition.
- Save the status change.
- Record the previous status.
- Record the new status.
- Record the administrator.
- Record the timestamp.
- Save optional notes.
- Send a notification if configured and appropriate.

The booking request is not automatically confirmed upon submission.

# 25. PROTECTED ADMINISTRATOR PORTAL

Create a separate internal administrative portal.

This is a proposed supporting feature for managing data submitted through the public website.

The public website must still match the five supplied reference designs.

Do not add an administrator dashboard to the public homepage.

## Admin authentication

Use Laravel's supported authentication system.

Implement:

- Secure login
- Logout
- Password reset when configured
- Authenticated sessions
- Role-based access
- Route protection
- Login rate limiting
- Optional two-factor authentication if supported by the starter kit

Disable public administrative registration.

Do not create hard-coded default production credentials.

Use a secure command or controlled seeder workflow for creating the first administrator.

## Admin routes

Suggested routes:

    /admin/login
    /admin/dashboard
    /admin/bookings
    /admin/bookings/{booking}
    /admin/inquiries
    /admin/inquiries/{inquiry}
    /admin/services
    /admin/settings

Use appropriate middleware, authorization policies and permissions.

## Admin dashboard

Display actual database-derived information:

- Pending bookings
- Confirmed bookings
- Completed bookings
- New contact inquiries
- Recent booking requests
- Recent inquiries

Do not invent operational metrics.

## Booking management

Allow authorized administrators to:

- View booking list
- Search booking references
- Filter by service
- Filter by status
- Filter by requested date
- View full booking details
- Review submitted containers
- Update booking status
- Set confirmed schedule
- Add internal notes
- View status history
- Export permitted booking data to CSV

Use server-side pagination.

Do not expose sensitive booking information through unauthorized routes.

## Inquiry management

Allow authorized administrators to:

- View inquiries
- Search and filter inquiries
- View inquiry details
- Mark inquiries as reviewed
- Assign an inquiry when applicable
- Mark inquiries as responded
- Archive inquiries

Do not claim an email was sent if the administrator only changes the inquiry status.

## Service management

Allow authorized administrators to:

- Update service names
- Update service descriptions
- Update approved images
- Activate or deactivate services
- Reorder services

Do not allow deletion that would break existing booking relationships.

## Company settings

Allow authorized administrators to configure:

- Contact information
- Business address
- Office hours
- Notification email
- Map link
- Approved logo
- Other appropriate public business information

Validate uploaded assets.

Maintain the established APX branding.

# 26. SECURITY REQUIREMENTS

Follow current Laravel security best practices.

Implement:

- CSRF protection
- Server-side request validation
- Authorization policies
- Secure password hashing
- Session protection
- Login rate limiting
- Public form rate limiting
- Spam protection
- Output escaping
- Mass assignment protection
- Safe file upload validation
- SQL injection prevention
- XSS prevention
- Protection against unauthorized record access
- Secure cookie configuration
- Appropriate HTTP security headers

Do not:

- Store plaintext passwords
- Hard-code secrets
- Commit .env files
- Expose database credentials to React
- Expose admin functionality to unauthenticated visitors
- Return sensitive exception details in production
- Trust client-side validation alone
- Use raw SQL interpolation
- Store unnecessarily sensitive customer details

Use Laravel Form Requests for validation.

Use policies and middleware for access control.

Apply a reasonable content security policy compatible with the website's actual fonts, images and WebGL resources.

Do not introduce insecure wildcard exceptions merely to make development easier.

# 27. PRIVACY AND DATA PROTECTION

The website collects customer contact and booking information.

Provide:

- Privacy policy page
- Terms of use page
- Clear information about submitted data
- Restricted administrative access
- Appropriate retention configuration
- Secure form submission
- Mechanisms for authorized correction or deletion when appropriate

Follow applicable Philippine data privacy requirements.

Legal content must be treated as draft until reviewed by the business.

Do not claim that the application is automatically compliant with every legal requirement.

Avoid unnecessary personal data collection.

Do not publish customer information.

# 28. EMAIL AND NOTIFICATIONS

Implement optional email functionality using Laravel Mail and Notifications.

When configured:

- Notify APX of new booking requests.
- Notify APX of new inquiries.
- Send customers booking request acknowledgments.
- Send appropriate booking status updates.

Use queued notifications where practical.

Email templates should follow APX branding.

Important:

The core booking and contact form submissions must work even when an email provider has not been configured.

If email delivery fails:

- Preserve the saved database record.
- Log the notification failure.
- Do not falsely state that the email was delivered.

Support a development mail configuration.

Do not invent SMTP credentials.

# 29. IMAGE ASSETS AND PHOTOGRAPHY

Use the supplied individual image assets where available.

Suggested asset organization:

    public/images/branding/apx-logo.webp

    public/images/home/hero-container-yard.webp
    public/images/home/about-container-yard.webp
    public/images/home/operations-showcase.webp
    public/images/home/company-approach.webp

    public/images/services/container-handling.webp
    public/images/services/yard-operations.webp
    public/images/services/truck-coordination.webp
    public/images/services/logistics-support.webp
    public/images/services/scheduling-coordination.webp
    public/images/services/cargo-movement.webp

    public/images/about/about-hero.webp
    public/images/about/company-story.webp
    public/images/about/company-commitment.webp

    public/images/booking/booking-hero.webp
    public/images/booking/booking-support.webp

    public/images/contact/contact-hero.webp
    public/images/contact/contact-yard.webp

Use meaningful filenames.

Optimize images into WebP or AVIF where appropriate.

Use responsive image sizing.

Lazy-load below-the-fold images.

Specify image dimensions or aspect ratios to prevent layout shift.

Use appropriate alt text.

Do not use unrelated stock photography.

Do not repeatedly use the same image for every section if distinct assets are available.

If individual image assets are unavailable:

- Use supplied licensed source images where appropriate.
- Extract only usable photographic regions from design references if necessary.
- Do not include screenshot text or UI elements inside photographic assets.
- Use clearly identified temporary placeholders if required.
- Document which final assets are missing.

Do not claim generated industrial images depict APX's actual facilities.

# 30. SEO

Implement page-specific SEO.

Include:

- Unique page titles
- Meta descriptions
- Canonical URLs
- Open Graph metadata
- Social sharing images where configured
- Favicon based on the supplied APX logo
- Semantic headings
- Proper heading hierarchy
- Descriptive URLs
- XML sitemap
- robots.txt
- Appropriate structured data

Use one meaningful H1 per page.

Use Inertia Head components or an equivalent correct approach.

Evaluate Inertia SSR if needed for reliable indexing and social previews.

Configure production URLs correctly.

Exclude administrator pages from indexing.

Do not create fake reviews, ratings, awards or structured business information.

Use only verified company information in Organization or LocalBusiness structured data.

# 31. ACCESSIBILITY

Target WCAG AA accessibility practices.

Implement:

- Semantic HTML
- Accessible navigation
- Keyboard support
- Focus management
- Focus-visible indicators
- Correct form labels
- Helpful validation messages
- Accessible dialogs
- Sufficient text contrast
- Appropriate alt text
- Accessible mobile menu
- Skip-to-content link
- Reduced-motion support
- Accessible loading states

Use aria attributes only when necessary.

Do not use clickable div elements when buttons or links are appropriate.

Do not rely exclusively on colors to convey meaning.

Ensure the 3D scene is decorative and does not prevent access to website content.

# 32. PERFORMANCE OPTIMIZATION

The website must feel fast and polished.

Optimize:

- JavaScript bundle size
- CSS bundle size
- Font loading
- Image sizes
- 3D model sizes
- WebGL rendering
- Server queries
- Database indexes
- Route loading
- Cache behavior

Use:

- Route-level code splitting
- Lazy loading
- Dynamic imports
- Optimized asset delivery
- Production Vite build
- Laravel configuration caching
- Appropriate server caching
- Efficient Eloquent queries
- Eager loading where needed

Prevent N+1 query problems.

Avoid unnecessary React re-renders.

Avoid huge global animation bundles.

Use optimized static fallbacks for the homepage.

Aim for good Core Web Vitals under representative network and device conditions.

Targets:

- LCP approximately 2.5 seconds or better
- CLS approximately 0.1 or less
- INP approximately 200ms or less

Treat these as measurable performance goals, not guaranteed results.

Measure actual performance and report limitations.

# 33. UI/UX QUALITY RULES

The website must not resemble a generic AI-generated template.

Strictly avoid:

- Generic SaaS designs
- Excessive gradients
- Glassmorphism everywhere
- Neon effects
- Generic dashboard layouts on public pages
- Excessive rounded cards
- Repetitive identical grids
- Unnecessary floating elements
- Oversized icon backgrounds
- Unrelated decorative graphics
- Excessive whitespace without purpose
- Poor typography
- Fake operational statistics
- Fake customer testimonials
- Fake partner logos
- Fake awards
- Fake certifications
- Fabricated contact information
- Cartoon-like 3D machinery

Prioritize:

- Faithful reference reproduction
- Excellent typography
- Clear visual hierarchy
- Industrial realism
- Refined image compositions
- Brand consistency
- Responsive usability
- Functional interactions
- Premium spacing
- Thoughtful animation

# 34. TESTING REQUIREMENTS

Implement meaningful automated tests.

Use the testing framework supported by the Laravel installation.

## Public page tests

Verify:

- Home page loads.
- About page loads.
- Services page loads.
- Booking page loads.
- Contact page loads.
- Legal pages load.
- Valid routes return appropriate responses.

## Booking tests

Verify:

- Valid booking submissions are saved.
- Booking references are unique.
- Invalid requests are rejected.
- Conditional fields are validated correctly.
- Inactive services cannot be booked.
- Related containers are saved.
- Booking status starts as Pending.
- Failed validation does not create records.
- Unauthorized users cannot access private booking records.
- Duplicate submission handling behaves correctly.
- Notifications are dispatched only as intended.

## Contact tests

Verify:

- Valid inquiries are saved.
- Invalid email addresses are rejected.
- Required fields are enforced.
- Rate limiting works.
- Errors do not produce false success messages.

## Admin tests

Verify:

- Unauthenticated visitors cannot access admin routes.
- Non-admin users cannot access restricted functions.
- Authorized administrators can view bookings.
- Valid status transitions work.
- Invalid transitions are rejected.
- Status histories are recorded.
- Unauthorized data access is prevented.

## Frontend tests

Verify:

- TypeScript compilation
- Form interactions
- Navigation behavior
- Mobile menu behavior
- Conditional form fields
- Loading states
- Error states
- Reduced-motion behavior
- 3D fallback behavior

Run a production build.

Resolve errors before reporting completion.

# 35. BROWSER TESTING AND VISUAL COMPARISON

Use browser automation, preferably Playwright or another available browser testing capability.

Do not declare the website visually correct without opening it in a browser.

For each public page:

1. Open the implemented page.
2. Capture a full-page desktop screenshot.
3. Compare the screenshot against its approved reference image.
4. Inspect the header.
5. Inspect the hero.
6. Inspect typography.
7. Inspect spacing.
8. Inspect component dimensions.
9. Inspect image cropping.
10. Inspect CTA positioning.
11. Inspect the footer.
12. Identify visual discrepancies.
13. Improve the implementation.
14. Repeat until the design is acceptably close.

Capture screenshots at representative desktop and mobile sizes.

Suggested screenshot outputs:

    screenshots/home-desktop.png
    screenshots/about-desktop.png
    screenshots/services-desktop.png
    screenshots/booking-desktop.png
    screenshots/contact-desktop.png

    screenshots/home-mobile.png
    screenshots/about-mobile.png
    screenshots/services-mobile.png
    screenshots/booking-mobile.png
    screenshots/contact-mobile.png

Use actual browser rendering.

Do not generate mock screenshots that do not reflect the implemented application.

Check:

- Browser console errors
- Failed network requests
- Missing images
- WebGL errors
- JavaScript exceptions
- Horizontal overflow
- Layout shifts
- Broken navigation
- Broken forms

Test a complete booking submission using test data in an authorized development or test database.

Test a contact submission.

Verify the corresponding database records.

Test administrator login and management features.

Do not use real customer information in development tests.

# 36. ENVIRONMENT CONFIGURATION

Provide a safe .env.example.

Suggested configuration:

    APP_NAME="APX Systems Logistics"
    APP_ENV=local
    APP_DEBUG=true
    APP_URL=http://localhost:8000

    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=apx_logistics
    DB_USERNAME=your_local_user
    DB_PASSWORD=

    SESSION_DRIVER=database
    CACHE_STORE=database
    QUEUE_CONNECTION=database

Configure application and business timezone handling appropriately.

Use Asia/Manila for customer-facing schedules.

Store timestamps consistently and convert them correctly for display.

Ensure the required session, cache and job migrations exist.

Do not expose actual database passwords.

Do not commit the real .env file.

In production:

    APP_ENV=production
    APP_DEBUG=false

Use a properly configured production URL and secure environment credentials.

# 37. DEVELOPMENT COMMANDS

Use commands appropriate to the actual environment and installed dependencies.

Typical setup may involve:

    composer install
    npm install
    php artisan key:generate
    php artisan migrate
    npm run dev

Run the Laravel development server or the starter kit's supported combined development command.

Typical verification commands:

    php artisan test
    npm run build

Run the project's configured linting, formatting and TypeScript checks.

Do not assume script names without inspecting package.json.

Do not claim commands succeeded unless they were executed successfully.

Do not run destructive migration commands against an existing database.

# 38. DEPLOYMENT READINESS

Prepare the project for deployment on a standard Laravel-compatible Linux hosting environment.

Support:

- Nginx or Apache
- PHP-FPM
- MySQL
- HTTPS
- Composer
- Production Vite assets
- Laravel queue workers when configured
- Laravel scheduler if required

Document:

- Required PHP version
- Required PHP extensions
- Node.js requirements
- Composer requirements
- MySQL requirements
- Environment variables
- Installation process
- Database creation
- Safe migrations
- Administrator creation
- Production build
- Web server document root
- Storage permissions
- Queue worker configuration
- Mail configuration
- Backup considerations

The public document root must point to Laravel's public directory.

Do not expose the project root, .env file or private application directories.

Include a README with practical setup instructions.

# 39. IMPLEMENTATION PHASES

Perform development in a logical sequence.

## Phase 1 — Project inspection and setup

- Inspect references.
- Inspect workspace.
- Verify environment.
- Initialize or integrate Laravel.
- Configure React, TypeScript, Inertia and Vite.
- Configure MySQL.
- Install compatible dependencies.

## Phase 2 — Global design system

- Branding
- Colors
- Typography
- Layout
- Header
- Footer
- Buttons
- Icons
- Responsive foundation

## Phase 3 — Home page

Reproduce the approved homepage sections.

Use a high-quality static hero fallback while developing the actual 3D scene.

## Phase 4 — Inner pages

Build:

- About Us
- Services
- Booking
- Contact Us

Match their respective attached references.

## Phase 5 — Database and backend

Implement:

- Migrations
- Models
- Relationships
- Controllers
- Form requests
- Booking functionality
- Inquiry functionality

## Phase 6 — Administrator portal

Implement protected authentication, management interfaces and settings.

## Phase 7 — 3D environment

Develop the mobile crane, truck, containers, environment and loading animation.

Integrate the scene into the homepage.

## Phase 8 — Animation and responsive refinement

Implement page transitions, scrolling effects, hover effects and responsive layouts.

## Phase 9 — Testing and quality assurance

Run automated tests.

Run browser tests.

Compare actual screenshots against design references.

Resolve defects.

## Phase 10 — Documentation

Complete setup instructions, deployment notes, asset information and final implementation report.

Do not stop after creating the initial project skeleton.

Continue implementing the requested features within the available environment.

# 40. DEFINITION OF DONE

The project is considered complete only when the following requirements are satisfied or explicitly reported as blocked.

## Visual

- All five public pages implemented
- Original APX logo used
- Approved reference layouts closely reproduced
- Consistent header and footer
- Consistent typography
- Correct brand colors
- Professional industrial photography
- No unrelated branding

## Frontend

- React and TypeScript implementation
- Responsive layouts
- Functional navigation
- Smooth transitions
- Functional mobile menu
- Working buttons
- Accessible UI
- No unresolved major layout errors

## 3D hero

- Correct mobile telescopic-boom crane
- Realistic container yard environment
- Truck with empty trailer
- Visible container lifting and lowering
- Synchronized crane animation
- Working static fallback
- Reduced-motion support
- Performance considerations

If production-grade 3D assets are unavailable, clearly report the difference between the implemented prototype and the intended final visual quality.

## Backend

- Laravel application
- MySQL database integration
- Functional booking form
- Functional inquiry form
- Validated data
- Actual database persistence
- Unique booking references
- Booking status management

## Administrator portal

- Protected login
- Authorized booking management
- Authorized inquiry management
- Service management
- Configurable company contact information

## Quality

- Production build succeeds
- Automated tests executed
- Browser testing completed where available
- Major visual issues resolved
- No known critical security defects
- README completed
- Missing assets and blocked requirements documented

Do not represent incomplete work as completed.

# 41. FINAL REPORTING

After implementation, provide a concise but comprehensive completion report containing:

1. Implemented pages
2. Implemented backend features
3. Database tables
4. Administrator functionality
5. 3D animation status
6. Responsive design status
7. Installed technologies and package versions
8. Commands successfully executed
9. Automated test results
10. Browser test results
11. Screenshot locations
12. Setup instructions
13. Missing or temporary assets
14. Any blocked requirements
15. Known limitations
16. Remaining production configuration

Clearly distinguish verified functionality from proposed or untested functionality.

# FINAL DIRECTIVE

Build the complete APX Systems Logistics website directly in the project workspace.

Use the attached Home, About Us, Services, Booking and Contact Us images as the authoritative design references.

Preserve the original APX logo.

Maintain a consistent premium blue, white, navy and industrial gray visual identity.

Use a realistic yellow mobile telescopic-boom crane, not a gantry crane.

The homepage's signature experience must be the animated 3D container yard showing the mobile crane lifting a shipping container, moving it toward an empty truck trailer and gently lowering it into position.

Develop the application using Laravel, React, TypeScript, Inertia.js, Vite and MySQL.

Implement functional public forms, backend validation, database persistence, administrator management, responsive layouts and professional animations.

Do not redesign the website into another company's brand.

Do not use a generic template instead of the supplied references.

Do not simply provide explanations or code snippets.

Implement, test, inspect, refine and document the actual application.

Begin development now.