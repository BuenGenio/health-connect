#!/bin/bash
# Quick migration script to update Vuex to Pinia for Vite compatibility
# This re-applies the Vue 3 migration that was reverted by git checkout

echo "Migrating Vuex to Pinia for Vite compatibility..."

# Fix all vuex imports
find src -type f \( -name "*.vue" -o -name "*.js" \) -exec sed -i \
  -e "s/import { mapState, mapGetters } from 'vuex'/import { useHealthStore } from '..\/store\/index.js'\nimport { storeToRefs } from 'pinia'/g" \
  -e "s/import { mapGetters } from 'vuex'/import { useHealthStore } from '..\/store\/index.js'\nimport { storeToRefs } from 'pinia'/g" \
  -e "s/import { mapState } from 'vuex'/import { useHealthStore } from '..\/store\/index.js'\nimport { storeToRefs } from 'pinia'/g" \
  {} \;

# Fix $store.dispatch and $store.commit in templates
find src -name "*.vue" -exec sed -i \
  -e "s/\$store\.dispatch('\([^']*\)', \(.*\))/store.\1(\2)/g" \
  -e "s/\$store\.commit('\([^']*\)', \(.*\))/store.\1 = \2/g" \
  -e "s/\$store\.commit('showSidebar', \(.*\))/store.showSidebar = \1/g" \
  {} \;

# Add .vue extensions to component imports (but not to npm packages)
find src -type f \( -name "*.vue" -o -name "*.js" \) -exec perl -i -pe \
  "s/from ['\"](\.\.?\/[^'\"]+)(?<!\.vue)(?<!\.js)(?<!@)['\"]/from '\$1.vue'/g if /^import/ && !/from ['\"][@\w]/" \
  {} \;

echo "Migration complete! Please review the changes and test the build."
