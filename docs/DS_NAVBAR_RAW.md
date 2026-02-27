# Raw DS Navbar (ef-design-system)

From `node_modules/@tonyh-2-eightfold/ef-design-system`. The package ships only built files (`dist/`); this is the structure and styles.

---

## 1. Component props (API)

```ts
Navbar({
  tabs,              // { id, label, path?, chevron? }[]
  avatarMenuItems,   // { label, path }[]
  user,             // { name, avatarType: 'photo'|'initials', avatarPhotoSrc?, avatarInitials?, avatarColor? }
  switchOptions?,   // { userId, label }[]
  onSwitchUser?,
  activePath?,
  homePath?,
  logoSrc?,
  productName?,
  productIconSrc?,
  searchPlaceholder?,
  onSearchChange?,
  LinkComponent?,
  NavLinkComponent?
})
```

---

## 2. DOM structure (from built JS)

```html
<nav class="navbar">
  <div class="navbar__inner">
    <!-- Left -->
    <div class="navbar__left">
      <button type="button" class="navbar__menu-btn" aria-label="Open menu">
        <span class="material-symbols-outlined navbar__menu-btn-icon">menu</span>
      </button>
      <a to={homePath} class="navbar__branding">
        <img src={logoSrc} alt="" class="navbar__logo" />
        <div class="navbar__divider" />
        <div class="navbar__product">
          <img src={productIconSrc} class="navbar__product-icon" width="40" height="40" />
          <span class="navbar__product-name">{productName}</span>
        </div>
      </a>
      <!-- Tabs (Radix Tabs.Root / Tabs.List) -->
      <div class="navbar__tabs">
        <ul class="navbar__tabs-list">
          {tabs.map → NavLink or Link with class "navbar__tab navbar__tab--link" + "navbar__tab--active" when active}
        </ul>
      </div>
    </div>

    <!-- Right -->
    <div class="navbar__right">
      <div class="navbar__search">
        <span class="material-symbols-outlined navbar__search-icon">search</span>
        <input type="search" class="navbar__search-input" placeholder={searchPlaceholder} />
      </div>
      <div class="navbar__divider navbar__divider--vertical" />
      <button type="button" class="navbar__btn navbar__btn--menu" aria-label="App switcher">
        <span class="material-symbols-outlined navbar__btn-icon">apps</span>
        <span class="material-symbols-outlined navbar__btn-icon navbar__btn-icon--sm">expand_more</span>
      </button>
      <!-- Avatar dropdown (Radix DropdownMenu) -->
      <DropdownMenu>
        <Trigger asChild>
          <button type="button" class="navbar__avatar">
            <span class="navbar__avatar-inner" style={avatarColor}>{avatarInitials or <img>}</span>
            <span class="material-symbols-outlined navbar__avatar-caret">expand_more</span>
          </button>
        </Trigger>
        <Content class="navbar__avatar-menu">
          <div class="navbar__avatar-menu-inner">
            {avatarMenuItems.map → Link with class "navbar__avatar-menu-item"}
            {/* optional switch section */}
          </div>
        </Content>
      </DropdownMenu>
    </div>
  </div>

  <!-- Mobile drawer (Radix Dialog) -->
  <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
    <Overlay class="navbar__menu-overlay" />
    <Content class="navbar__menu-drawer">
      <div class="navbar__menu-header">
        <span class="navbar__product-name">{productName}</span>
        <button class="navbar__menu-close">close</button>
      </div>
      <nav class="navbar__menu-nav">
        {tabs.map → Link with class "navbar__menu-link"}
      </nav>
    </Content>
  </Dialog>
</nav>
```

---

## 3. Navbar CSS (from dist/assets/index.css)

Variables scoped to `.navbar`:

```css
.navbar {
  --color-bg1-grey: #F6F7F8;
  --color-bg2-grey: #D9DCE1;
  --color-bg-glass: rgba(255, 255, 255, .92);
  --color-bg-default: #FFFFFF;
  --color-tertiary-grey: #69717F;
  --color-secondary-blue: #146DA6;
  --color-secondary-grey: #4F5666;
  --color-primary-grey: #343C4C;
  --color-primary-blue-violet: #2B3271;
  --color-primary-blue-green: #025966;
  --color-bg2-blue-green: #B0F3FE;
  --gradient-ask: linear-gradient(90deg, rgba(188, 228, 255, 1) 0%, rgba(202, 207, 252, 1) 49%, rgba(234, 211, 232, 1) 100%);
  --radius: 5px;
  --blur: 10px;
  --tab-gap: 16px;
  --tab-padding-x: 8px;
  --tab-label-gap: 4px;
  --breakpoint-tablet: 1024px;
  --breakpoint-mobile: 360px;
  --font-body2: var(--typography-header5);
  --font-button2: var(--typography-button2);
  --font-body3: var(--typography-body3);
  --font-product: var(--typography-button3);
}

.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; }

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px 0 24px;
  height: 80px;
  background: var(--color-bg-glass);
  backdrop-filter: blur(var(--blur));
  -webkit-backdrop-filter: blur(var(--blur));
  border-bottom: 1px solid var(--color-bg2-grey);
}

.navbar__left { display: flex; align-items: stretch; gap: 40px; }

.navbar__menu-btn {
  display: none;
  align-items: center; justify-content: center;
  width: 40px; height: 40px;
  padding: 0; margin: 0;
  background: var(--color-bg-default);
  border: none;
  border-radius: 24px;
  cursor: pointer;
  flex-shrink: 0;
}
.navbar__menu-btn:hover { background: #f8fafc; }
.navbar__menu-btn-icon { font-size: 24px !important; color: var(--color-primary-grey); }

.navbar__branding { display: flex; align-items: center; gap: 12px; text-decoration: none; color: inherit; cursor: pointer; }
.navbar__branding:hover { color: inherit; }
.navbar__logo { width: 24px; height: 24px; flex-shrink: 0; }
.navbar__divider { width: 1px; height: 24px; background: var(--color-bg2-grey); }
.navbar__divider--vertical { width: 1px; height: 24px; margin: 0; flex-shrink: 0; }
.navbar__product { display: flex; align-items: center; gap: 4px; }
.navbar__product-icon { width: 40px; height: 40px; flex-shrink: 0; }
.navbar__product-name { font: var(--font-product); color: var(--color-secondary-grey); }

.navbar__tabs { flex: 1; align-self: stretch; min-height: 80px; }
.navbar__tabs-list {
  display: flex; align-items: stretch; gap: var(--tab-gap);
  list-style: none; margin: 0; padding: 0;
  height: 100%; min-height: 80px;
  overflow-x: auto; flex-wrap: nowrap;
}
.navbar__tab {
  display: flex; align-items: center; justify-content: center;
  margin: 0; padding: 0 var(--tab-padding-x);
  font: var(--font-body2); color: var(--color-secondary-grey);
  background: none; border: none; cursor: pointer;
  transition: color .15s; position: relative; min-width: 0;
  box-sizing: border-box; white-space: nowrap;
}
.navbar__tab:after { content: ""; position: absolute; bottom: 0; left: 0; right: 0; height: 4px; background: transparent; }
.navbar__tab:hover { color: var(--color-tertiary-grey); }
.navbar__tab--link { text-decoration: none; color: var(--color-secondary-grey); }
.navbar__tab--link:hover { color: var(--color-tertiary-grey); }
.navbar__tab--link.navbar__tab--active { color: var(--color-secondary-blue); }
.navbar__tab--link.navbar__tab--active:after { background: var(--color-secondary-blue); }
.navbar__tab[data-state=active] { color: var(--color-secondary-blue); }
.navbar__tab[data-state=active]:after { background: var(--color-secondary-blue); }
.navbar__tab-label { display: inline-flex; align-items: center; gap: var(--tab-label-gap); padding: 0; margin: 0; white-space: nowrap; }
.navbar__tab-chevron { font-size: 20px !important; width: 20px; }

.navbar__right { display: flex; align-items: center; gap: 12px; }
.navbar__search {
  display: flex; align-items: center; gap: 6px;
  width: 280px; height: 40px;
  padding: 6px 10px;
  background: var(--color-bg-default);
  border: 1px solid var(--color-tertiary-grey);
  border-radius: 24px;
}
.navbar__search-icon { font-size: 20px !important; color: var(--color-tertiary-grey); flex-shrink: 0; }
.navbar__search-input {
  flex: 1; min-width: 0; padding: 0;
  font: 500 16px/1.5 var(--font-family);
  color: var(--color-primary-grey);
  background: none; border: none; outline: none;
}
.navbar__search-input::placeholder { color: var(--color-tertiary-grey); }

.navbar__btn {
  position: relative;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  min-width: 40px; height: 40px; padding: 8px;
  background: var(--color-bg-default);
  border: none; border-radius: 24px;
  cursor: pointer; transition: background .15s;
}
.navbar__btn:hover { background: #f8fafc; }
.navbar__btn-icon { font-size: 20px !important; color: var(--color-primary-grey); }
.navbar__btn--menu { padding: 8px 4px; gap: 2px; }

.navbar__avatar {
  display: flex; align-items: center; gap: 4px;
  padding: 0 4px 0 0;
  background: none; border: none; border-radius: 24px;
  cursor: pointer; text-decoration: none; color: inherit; font: inherit;
}
.navbar__avatar:focus-visible { outline: 2px solid var(--color-secondary-blue); outline-offset: 2px; }
.navbar__avatar-caret { font-size: 20px !important; color: var(--color-primary-grey); flex-shrink: 0; }
.navbar__avatar-inner {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px;
  font: var(--font-body3); font-weight: 600; color: var(--color-primary-grey);
  background: var(--color-bg2-grey);
  border-radius: 50%;
  overflow: hidden;
}
.navbar__avatar-img { width: 100%; height: 100%; object-fit: cover; }
.navbar__avatar:hover .navbar__avatar-inner { background: #c4c8d1; }

.navbar__avatar-menu { min-width: 220px; padding: 0; background: transparent; border-radius: 12px; box-shadow: ...; z-index: 200; }
.navbar__avatar-menu-inner { padding: 12px 8px; background-color: #fff; border-radius: 12px; ... }
.navbar__avatar-menu-item { display: block; width: 100%; padding: 4px 8px; font: var(--typography-body2); ... }
.navbar__avatar-menu-item:hover,
.navbar__avatar-menu-item--active { background: var(--color-bg1-grey); }

/* Mobile */
@media (max-width: 1024px) {
  .navbar__menu-btn { display: flex; }
  .navbar__tabs { display: none; }
  .navbar__left { gap: 16px; }
}
@media (max-width: 360px) {
  .navbar__logo, .navbar__divider { display: none; }
  .navbar__left { gap: 12px; }
  .navbar__search { width: 200px; min-width: 120px; }
}

.navbar__menu-overlay { position: fixed; inset: 0; background: #0006; z-index: 101; }
.navbar__menu-drawer { position: fixed; top: 0; left: 0; bottom: 0; width: min(320px, 85vw); ... }
.navbar__menu-header { ... }
.navbar__menu-close { ... }
.navbar__menu-nav { ... }
.navbar__menu-link { ... }
```

---

## 4. Dependencies used by the Navbar

- **Radix UI**: `@radix-ui/react-dialog` (mobile drawer), `@radix-ui/react-dropdown-menu` (avatar menu), `@radix-ui/react-tabs` (tabs).
- **Icons**: Material Symbols Outlined (class `material-symbols-outlined`).
- **No Tailwind** in the DS; all styling is this custom CSS + CSS variables.
