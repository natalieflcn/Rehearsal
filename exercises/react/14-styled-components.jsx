/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: Tailwind CSS + React Component Styling
 * Difficulty: Beginner–Intermediate
 *
 * Instructions:
 * - Use React functional components.
 * - Use Tailwind CSS for styling.
 * - Make layouts responsive.
 * - Avoid writing unnecessary custom CSS.
 */

// ============================================================
// 1. BUILD A RESPONSIVE PROFILE CARD
// ============================================================
// Create a reusable ProfileCard component.
//
// Requirements:
// - Display a profile image, name, role, and short bio.
// - Add a background color and text colors.
// - Center the text.
// - Apply padding, margin, and rounded corners.
// - Add a subtle border.
// - Make the card responsive.
//
// ============================================================
// 2. CREATE A REUSABLE BUTTON COMPONENT
// ============================================================
// Create a Button component that accepts props.
//
// Requirements:
// - Accept children, disabled, and variant props.
// - Support primary, secondary, and danger variants.
// - Use a styles object to map variants to Tailwind classes.
// - Apply different styles when disabled.
// - Include hover and focus states.
// - Reuse the Button component in multiple places.
//
// ============================================================
// 3. BUILD A RESPONSIVE NAVIGATION BAR
// ============================================================
// Create a reusable Navbar component.
//
// Requirements:
// - Display a logo and navigation links.
// - Use Flexbox to align elements.
// - Space navigation links evenly.
// - Center items vertically.
// - Change the layout at different breakpoints.
// - Add hover and focus styles to navigation links.
//
// ============================================================
// 4. CREATE A TWO-COLUMN DASHBOARD LAYOUT
// ============================================================
// Build a dashboard layout using CSS Grid.
//
// Requirements:
// - Create a sidebar and main content area.
// - Use grid-cols and grid-rows to define the layout.
// - Make the layout fill the viewport height.
// - Add spacing between grid items.
// - Make the sidebar disappear or collapse on smaller screens.
//
// ============================================================
// 5. BUILD A RESPONSIVE CARD GRID
// ============================================================
// Create a ResourceGrid component.
//
// Requirements:
// - Render an array of resource objects.
// - Display each resource inside a reusable card.
// - Use CSS Grid to organize the cards.
// - Display one column on mobile.
// - Increase the number of columns at larger breakpoints.
// - Keep consistent spacing between cards.
//
// ============================================================
// 6. BUILD A FLEXBOX SIDEBAR AND CONTENT AREA
// ============================================================
// Create a page layout with a sidebar and main content.
//
// Requirements:
// - Use flex to create the layout.
// - Use flex-row on larger screens.
// - Use flex-col on smaller screens.
// - Make the sidebar a fixed or controlled width.
// - Allow the main content to expand.
// - Use justify-between and items-center where appropriate.
//
// ============================================================
// 7. CREATE A RESPONSIVE LOGIN FORM
// ============================================================
// Build a LoginForm component.
//
// Requirements:
// - Include email and password inputs.
// - Add labels and placeholder text.
// - Style placeholders using Tailwind.
// - Center the form horizontally and vertically.
// - Add focus styles to the inputs.
// - Add a submit button.
// - Make the form width responsive.
//
// ============================================================
// 8. BUILD A FORM WITH VALIDATION STATES
// ============================================================
// Create a registration form with React state.
//
// Requirements:
// - Include name, email, and password fields.
// - Track input values using useState.
// - Display an error message when a required field is empty.
// - Conditionally apply border colors based on validation state.
// - Style error messages separately from normal helper text.
// - Disable submission when the form is invalid.
//
// ============================================================
// 9. CREATE A REUSABLE INPUT COMPONENT
// ============================================================
// Build a reusable Input component.
//
// Requirements:
// - Accept label, type, value, onChange, and placeholder props.
// - Support an error prop.
// - Conditionally apply error styles.
// - Include focus and disabled states.
// - Use the component in both login and registration forms.
//
// ============================================================
// 10. BUILD A TASK LIST WITH DIVIDERS
// ============================================================
// Create a TaskList component.
//
// Requirements:
// - Render a list of task objects.
// - Separate each task with a horizontal divider.
// - Add consistent vertical spacing.
// - Style completed tasks differently.
// - Use conditional class names based on task status.
//
// ============================================================
// 11. BUILD A MODAL OVERLAY
// ============================================================
// Create a reusable Modal component.
//
// Requirements:
// - Accept isOpen and onClose props.
// - Conditionally render the modal.
// - Cover the viewport with a semi-transparent overlay.
// - Position the modal in the center of the screen.
// - Apply a backdrop blur.
// - Add a close button.
// - Prevent the modal from displaying when isOpen is false.
//
// ============================================================
// 12. CREATE A RESPONSIVE RESOURCE DIRECTORY
// ============================================================
// Build a resource directory page.
//
// Requirements:
// - Display resource cards in a responsive grid.
// - Include a search input.
// - Include category filter buttons.
// - Style active and inactive filter buttons differently.
// - Add hover transitions to resource cards.
// - Use consistent spacing and typography.
//
// ============================================================
// 13. BUILD A CUSTOM CHECKBOX FILTER
// ============================================================
// Create a category filter component.
//
// Requirements:
// - Render multiple checkbox options.
// - Track selected categories using React state.
// - Style checkboxes using accent-color utilities.
// - Display selected categories differently.
// - Allow users to select multiple categories.
// - Include a clear filters button.
//
// ============================================================
// 14. CREATE A COMPONENT WITH DYNAMIC VARIANTS
// ============================================================
// Build a reusable Badge component.
//
// Requirements:
// - Accept variant and children props.
// - Support success, warning, danger, and neutral variants.
// - Use a styles object to map variants to Tailwind classes.
// - Apply the appropriate styles dynamically.
// - Reuse the component throughout your application.
//
// ============================================================
// 15. BUILD A RESPONSIVE HERO SECTION
// ============================================================
// Create a landing page hero section.
//
// Requirements:
// - Include a heading, description, and CTA button.
// - Use a custom font or font family.
// - Apply responsive text sizes.
// - Center content on smaller screens.
// - Use a different alignment on larger screens.
// - Add hover and transition effects to the CTA.
//
// ============================================================
// 16. CREATE A SCROLLABLE SIDEBAR
// ============================================================
// Build a dashboard sidebar with a long navigation list.
//
// Requirements:
// - Make the sidebar fill the available viewport height.
// - Allow the navigation content to scroll vertically.
// - Keep the sidebar header visible.
// - Center the sidebar horizontally within its parent when appropriate.
// - Prevent the main page from scrolling unnecessarily.
//
// ============================================================
// 17. CREATE A THEMED COMPONENT USING CUSTOM COLORS
// ============================================================
// Extend your Tailwind theme configuration.
//
// Requirements:
// - Define custom brand colors.
// - Extend the font family configuration.
// - Add custom font sizes.
// - Apply your custom theme values to a React component.
// - Use the custom styles consistently across multiple components.
//
// ============================================================
// 18. BUILD A REUSABLE ALERT COMPONENT
// ============================================================
// Create an Alert component.
//
// Requirements:
// - Accept type, message, and onClose props.
// - Support success, warning, and error variants.
// - Dynamically apply background and text colors.
// - Include a close button.
// - Add a transition when the alert appears.
// - Conditionally render the alert based on React state.
//
// ============================================================
// 19. BUILD A COMPLETE RESPONSIVE DASHBOARD
// ============================================================
// Create a dashboard interface using Tailwind.
//
// Requirements:
// - Create a responsive Navbar.
// - Create a sidebar.
// - Display summary statistic cards.
// - Display a recent activity section.
// - Use Grid for the main content.
// - Use Flexbox for smaller component layouts.
// - Add responsive breakpoints based on layout needs.
// - Include hover, focus, and disabled states.
// - Use reusable Button, Card, and Badge components.
//
// ============================================================
// 20. REFACTOR A PAGE INTO REUSABLE TAILWIND COMPONENTS
// ============================================================
// Build a resource management page and organize it into
// reusable React components.
//
// Requirements:
// - Create Navbar, Sidebar, Button, Card, Badge, and Input.
// - Use props to customize reusable components.
// - Use conditional class names for dynamic styling.
// - Use responsive Tailwind utilities.
// - Keep component-specific styling inside each component.
// - Avoid duplicating large groups of class names.
// - Use @apply only when there is a clear reason to
//   extract repeated CSS utilities.
//
// ============================================================
// END OF PRACTICE SET
// ============================================================
