# Vue 3 Migration Guide

This document outlines the migration from Vue 2 to Vue 3 for Nextcloud 31-32 compatibility.

## Status

### Completed
- ✅ Updated `appinfo/info.xml` to support Nextcloud 28-32
- ✅ Updated `composer.json` PHP version to 8.3
- ✅ Updated `package.json` dependencies to Vue 3 compatible versions
- ✅ Migrated `src/main.js` to Vue 3
- ✅ Created Pinia store (`src/store/index.js`) to replace Vuex
- ✅ Updated `src/App.vue` to use Pinia and Vue 3 Composition API

### Remaining Work

#### 1. Update All Vue Components (44 components)
All Vue components need to be updated from Vue 2 to Vue 3 syntax:

**Key Changes Required:**
- Replace `mapState`, `mapGetters`, `mapActions` from Vuex with Pinia's `storeToRefs` and direct store access
- Replace `this.$store` with the Pinia store instance
- Update component imports to include `.vue` extension explicitly
- Update event handlers and component props as needed
- Replace Vue 2 lifecycle hooks with Vue 3 equivalents if using Composition API

**Components to Update:**
- `src/modules/weight/*.vue` (7 files)
- `src/modules/feeling/*.vue` (4 files)
- `src/modules/measurement/*.vue` (5 files)
- `src/modules/sleep/*.vue` (4 files)
- `src/modules/smoking/*.vue` (5 files)
- `src/modules/activities/*.vue` (4 files)
- `src/modules/medication/*.vue` (3 files)
- `src/modules/persons/*.vue` (4 files)
- `src/shared/*.vue` (4 files)
- `src/Sidebar.vue`
- `src/Startpage.vue`

#### 2. Update Store Usage in Components
Replace Vuex usage patterns:

**Before (Vue 2 + Vuex):**
```javascript
import { mapState, mapGetters } from 'vuex'

computed: {
  ...mapState(['activePersonId', 'activeModule']),
  ...mapGetters(['person', 'canManage']),
},
methods: {
  handleClick() {
    this.$store.dispatch('setActivePerson', id)
  }
}
```

**After (Vue 3 + Pinia):**
```javascript
import { useHealthStore } from '../store/index.js'
import { storeToRefs } from 'pinia'

setup() {
  const store = useHealthStore()
  const { activePersonId, activeModule, person, canManage } = storeToRefs(store)
  
  return {
    store,
    activePersonId,
    activeModule,
    person,
    canManage,
  }
},
methods: {
  handleClick() {
    this.store.setActivePerson(id)
  }
}
```

#### 3. Update Chart.js Integration
- Chart.js has been updated to v4.x (from v2.x)
- `vue-chartjs` has been updated to v5.x (from v3.x)
- Review chart components for compatibility:
  - `src/shared/Chart.vue`
  - `src/modules/*/Chart.vue` files

#### 4. Testing
- Test all modules (Weight, Feeling, Measurement, Sleep, Smoking, Activities, Medication)
- Verify data loading and saving
- Test sidebar functionality
- Test person management
- Test sharing functionality

## Migration Steps for Individual Components

1. Import the Pinia store:
   ```javascript
   import { useHealthStore } from '../store/index.js'
   import { storeToRefs } from 'pinia'
   ```

2. Replace Vuex imports and usage:
   - Remove `import { mapState, mapGetters, mapActions } from 'vuex'`
   - Add Pinia imports as above

3. Update computed properties:
   - Replace `...mapState()` and `...mapGetters()` with `storeToRefs(store)`
   - Add `setup()` function to expose store and refs

4. Update method calls:
   - Replace `this.$store.dispatch('actionName', payload)` with `this.store.actionName(payload)`
   - Replace `this.$store.commit('mutationName', payload)` with direct state assignment: `this.store.stateProperty = value`

5. Update template references:
   - Replace `$store.dispatch()` with `store.actionName()`
   - Replace `$store.commit()` with direct state assignment

## Notes

- The old Vuex store (`src/store/store.js`) is kept for reference but should be removed once migration is complete
- All components can continue using Options API (no need to convert to Composition API unless desired)
- Pinia provides better TypeScript support and is the recommended state management solution for Vue 3
