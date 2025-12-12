# Design Guidelines: AI Ingredients → Local Recipe App

## Design Philosophy
Arabic-first, elegant mobile experience with offline-first capability and privacy-conscious design. The app must feel natural for Arabic users while maintaining accessibility for English speakers.

## Architecture Decisions

### Authentication
**No Authentication Required (MVP)**
- Single-user, local-first utility app
- All data stored locally using AsyncStorage/SQLite
- No account required for core functionality
- Include Settings screen with:
  - User preferences (country, currency, dietary restrictions)
  - Gemini AI toggle (disabled by default with consent screen)
  - Privacy controls for saving history

### Navigation Structure
**Stack Navigation with Modals**
- Primary Stack:
  - HomeScreen (entry point)
  - CameraScanScreen
  - IngredientEditorScreen
  - RecipeResultsScreen
  - RecipeDetailScreen
  - ShoppingListScreen
  - HistoryScreen
  - SettingsScreen
- Modal Screens:
  - Onboarding/Welcome (first launch)
  - Permissions Request
  - Gemini Consent Screen
  - Privacy Policy

## Screen Specifications

### 1. Welcome/Onboarding Screen
- **Purpose**: Introduce app, explain privacy, request permissions
- **Layout**:
  - Fullscreen with centered content
  - Top: App logo/illustration
  - Middle: Brief explanation in Arabic/English (3-4 bullet points)
  - Bottom: "Get Started" button
- **Safe Area**: Full insets with bottom padding for button

### 2. HomeScreen
- **Purpose**: Main navigation hub
- **Layout**:
  - Header: App title, settings icon (top-right)
  - Main content (centered vertically):
    - Large primary button: "مسح المكونات بالكاميرا" / "Scan Ingredients (Camera)"
    - Secondary button: "إضافة مكونات نصياً" / "Add Ingredients (Text)"
    - Three quick action cards: Recipes History, Shopping List, Settings
  - All buttons rounded (16px radius), subtle shadows
- **Safe Area**: top: insets.top + 24px, bottom: insets.bottom + 24px

### 3. CameraScanScreen
- **Purpose**: Capture ingredient photos
- **Layout**:
  - Fullscreen camera preview (no header)
  - Top overlay (semi-transparent): Instructions text "أظهر المكونات بوضوح" / "Show ingredients clearly"
  - Bottom controls bar:
    - Left: Last photo thumbnail (64x64, rounded)
    - Center: Large circular capture button (80px diameter, primary color)
    - Right: Torch toggle icon
  - Top-right corner: Auto-detection toggle switch
- **Components**:
  - expo-camera full preview
  - Semi-transparent overlay (rgba(0,0,0,0.3))
  - Floating buttons with drop shadows
- **Safe Area**: No header, custom bottom inset for controls

### 4. IngredientEditorScreen
- **Purpose**: Review and edit detected ingredients
- **Layout**:
  - Header: Title "المكونات" / "Ingredients", Cancel (left), Next (right)
  - Scrollable list of ingredient cards:
    - Each card: icon, name (Arabic + English), confidence score, quantity field, remove button
  - Floating Add Button (+) at bottom-right
  - Bottom: "إنشاء وصفات" / "Generate Recipes" button
- **Safe Area**: top: headerHeight + 16px, bottom: insets.bottom + 80px

### 5. RecipeResultsScreen
- **Purpose**: Display ranked recipe matches
- **Layout**:
  - Header: Title, back button (left)
  - Top card: Ingredients summary (chips) with match breakdown
  - Scrollable recipe cards:
    - Recipe title (Arabic + English)
    - Country badge, difficulty chip, time estimate
    - Match score (0-100) with visual indicator
    - Estimated cost in local currency
    - Quick actions: View, Save, Share
  - Animate cards on load (fade + slide)
- **Safe Area**: top: headerHeight + 16px, bottom: insets.bottom + 24px

### 6. RecipeDetailScreen
- **Purpose**: Full recipe instructions with scaling
- **Layout**:
  - Header: Recipe title, back button, share icon
  - Scrollable content:
    - Top section: Servings adjuster (+/- controls), prep time, difficulty, cost
    - Ingredients section: List with scaled quantities
    - Instructions section: Numbered steps in Arabic
    - Bottom: Nutrition estimates, substitution suggestions
  - Floating action button: "إضافة إلى قائمة التسوق" / "Add to Shopping List"
- **Safe Area**: top: headerHeight + 16px, bottom: insets.bottom + 80px

### 7. ShoppingListScreen
- **Purpose**: Manage shopping items with pricing
- **Layout**:
  - Header: Title, Clear All (right)
  - List items with checkboxes:
    - Item name, quantity, approximate price
    - Mark as purchased (strikethrough)
  - Bottom sticky card: Total estimated cost
- **Safe Area**: standard with list padding

### 8. HistoryScreen
- **Purpose**: View saved recipes and scans
- **Layout**:
  - Header: Title, search icon
  - Scrollable list: Date-grouped recipe cards
  - Empty state: Illustration + "لا توجد وصفات محفوظة" message
- **Safe Area**: standard

### 9. SettingsScreen
- **Purpose**: App configuration and preferences
- **Layout**:
  - Header: Title, Done button
  - Scrollable form sections:
    - Country & Currency
    - Default Servings
    - Dietary Preferences (checkboxes: حلال/Halal, نباتي/Vegan, etc.)
    - Budget Range slider
    - Advanced: Gemini AI toggle (disabled by default)
    - Privacy: Clear History, Delete All Data
- **Safe Area**: standard scrollable form

## Design System

### Color Palette
```
Primary: #007AFF (iOS blue)
Accent/Success: #34C759 (green)
Warning: #FF9500 (orange)
Error: #FF3B30 (red)

Light Mode:
  Background: #FFFFFF
  Secondary Background: #F2F2F7
  Text Primary: #000000
  Text Secondary: #8E8E93

Dark Mode:
  Background: #0A0A0A
  Secondary Background: #1C1C1E
  Text Primary: #FFFFFF
  Text Secondary: #8E8E93
```

### Typography
**Arabic:**
- Font: Tajawal or Cairo (via expo-font)
- Heading: Bold, 28-32px
- Body: Regular, 16-18px
- Caption: Regular, 14px

**English/Numbers:**
- Font: System (SF Pro/Roboto)
- Heading: SemiBold, 24-28px
- Body: Regular, 16px
- Caption: Regular, 13px

**RTL Support:**
- Default layout direction: RTL for Arabic
- Switch to LTR when English locale selected
- Mirror icons and layouts appropriately

### Spacing & Layout
- Base unit: 16px
- Card padding: 24px
- Corner radius: 16px for cards, 12px for buttons
- Touch targets: Minimum 48x48px
- List item height: Minimum 64px

### Component Specifications

**Buttons:**
- Primary: Solid color, rounded 12px, height 56px
- Secondary: Outlined, rounded 12px, height 48px
- Floating Action Button: Circular 64px, shadow (offset: 0,2; opacity: 0.10; radius: 2)
- All buttons have pressed state (opacity 0.7)

**Cards:**
- Background: Secondary background color
- Border radius: 16px
- Padding: 24px
- Shadow: Subtle on floating cards only (offset: 0,4; opacity: 0.08; radius: 8)

**Icons:**
- Use Feather icons from @expo/vector-icons
- Size: 24px for UI actions, 20px for inline icons
- NO EMOJIS anywhere in the app

**Forms:**
- Input height: 56px
- Border radius: 12px
- Label above input, helper text below
- Error state: Red border + error icon

### Animations & Transitions
- Screen transitions: slide from right (LTR) or left (RTL), 300ms
- Recipe card load: stagger fade + slide up, 150ms delay between cards
- Camera capture: Brief scale animation on capture button
- Ingredient add/remove: Fade + slide, 200ms
- All animations use ease-out timing

### Accessibility Requirements
- Minimum font size: 14px
- Contrast ratio: WCAG AA (4.5:1 for normal text)
- Touch targets: 48x48px minimum
- Screen reader support for all interactive elements
- High contrast mode compatibility
- Adjustable text size support

### Image Handling
- Compress all images to max 1024px shorter side before processing
- Camera preview: Full screen, maintain aspect ratio
- Thumbnails: 64x64px, rounded corners
- Recipe images (if any): 16:9 aspect ratio, lazy loading

### Localization
- Default: Arabic with RTL layout
- Secondary: English with LTR layout
- Use i18n-js for all text strings
- Date/time formatting: locale-aware (dayjs)
- Currency: Display in local currency (DZD) with proper formatting

### Privacy & Consent UI
- Gemini consent screen:
  - Clear explanation in Arabic
  - Warning icon
  - "I understand" checkbox
  - Enable/Cancel buttons
  - Link to Gemini privacy policy
- Permission requests: Native iOS/Android dialogs with clear explanations

### Critical Assets Needed
1. **App Icon**: 1024x1024px, food/ingredient themed
2. **Splash Screen**: Simple logo on primary color background
3. **Empty State Illustrations**: 
   - No recipes in history
   - No shopping list items
   - Camera permission denied
4. **Ingredient Category Icons** (12 icons):
   - Vegetables, Proteins, Dairy, Grains, Spices, Condiments, Fruits, etc.
5. **Country Flag Icons**: For recipe country badges (10-15 countries)

### Performance Considerations
- Image compression before all processing
- Lazy load recipe history
- Debounce search inputs
- Cache font loading
- Optimize re-renders with React.memo
- Virtualize long lists (FlatList)