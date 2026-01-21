# Component Migration Guide - Vue 2 to Vue 3 + Pinia

This guide provides find-and-replace patterns to quickly migrate remaining Vue components from Vuex to Pinia.

## Quick Migration Patterns

### 1. Update Script Section Imports

**Find:**
```javascript
import { mapState, mapGetters } from 'vuex'
```

**Replace with:**
```javascript
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
```

**Note:** Adjust the relative path (`../../store/index.js`) based on component location:
- Components in `src/modules/*/`: `../../store/index.js`
- Components in `src/shared/`: `../store/index.js`
- Components in `src/`: `./store/index.js`

### 2. Add Setup Function

**Find:**
```javascript
export default {
	name: 'ComponentName',
	components: { ... },
	computed: {
		...mapState(['state1', 'state2']),
		...mapGetters(['getter1', 'getter2']),
	},
```

**Replace with:**
```javascript
export default {
	name: 'ComponentName',
	components: { ... },
	setup() {
		const store = useHealthStore()
		const { state1, state2, getter1, getter2 } = storeToRefs(store)
		
		return {
			store,
			state1,
			state2,
			getter1,
			getter2,
		}
	},
	computed: {
		// Remove mapState and mapGetters, keep other computed properties
	},
```

### 3. Update Template Store References

**Find in templates:**
- `$store.dispatch('actionName', payload)` → `store.actionName(payload)`
- `$store.commit('mutationName', value)` → `store.mutationName = value` or `store.setValue(...)`

**Examples:**
- `@change="$store.dispatch('setValue', { key: 'key', value: $event.target.checked })"` 
  → `@change="store.setValue({ key: 'key', value: $event.target.checked })"`
  
- `@click="$store.dispatch('setActivePerson', index)"` 
  → `@click="store.setActivePerson(index)"`
  
- `@click="$store.commit('showSidebar', true)"` 
  → `@click="store.showSidebar = true"`

### 4. Update Methods Section

**Find:**
```javascript
methods: {
	someMethod() {
		this.$store.dispatch('actionName', payload)
	}
}
```

**Replace with:**
```javascript
methods: {
	someMethod() {
		this.store.actionName(payload)
	}
}
```

### 5. Update Component Imports

**Find:**
```javascript
import ComponentName from './ComponentName'
```

**Replace with:**
```javascript
import ComponentName from './ComponentName.vue'
```

**Note:** Vue 3 requires explicit `.vue` extensions for component imports.

## Store Action Mappings

Common Vuex actions → Pinia store methods:

| Vuex Action | Pinia Method |
|------------|--------------|
| `$store.dispatch('setValue', {...})` | `store.setValue({...})` |
| `$store.dispatch('setActivePerson', id)` | `store.setActivePerson(id)` |
| `$store.dispatch('setActiveModule', module)` | `store.setActiveModule(module)` |
| `$store.dispatch('rWeightDatasetsAppend', item)` | `store.rWeightDatasetsAppend(item)` |
| `$store.dispatch('rWeightDatasetsUpdate', item)` | `store.rWeightDatasetsUpdate(item)` |
| `$store.dispatch('rWeightDatasetsDelete', item)` | `store.rWeightDatasetsDelete(item)` |
| `$store.dispatch('measurementDatasetsAppend', item)` | `store.measurementDatasetsAppend(item)` |
| `$store.dispatch('feelingDatasetsAppend', item)` | `store.feelingDatasetsAppend(item)` |
| `$store.dispatch('sleepDatasetsAppend', item)` | `store.sleepDatasetsAppend(item)` |
| `$store.dispatch('smokingDatasetsAppend', item)` | `store.smokingDatasetsAppend(item)` |
| `$store.dispatch('activitiesDatasetsAppend', item)` | `store.activitiesDatasetsAppend(item)` |
| `$store.dispatch('medicationDatasetsAppend', item)` | `store.medicationDatasetsAppend(item)` |
| `$store.dispatch('medicationPlanDatasetsAppend', item)` | `store.medicationPlanDatasetsAppend(item)` |
| `$store.dispatch('loadSharees', query)` | `store.loadSharees(query)` |
| `$store.dispatch('addAclToCurrentPerson', acl)` | `store.addAclToCurrentPerson(acl)` |
| `$store.dispatch('deletePerson', person)` | `store.deletePerson(person)` |
| `$store.dispatch('addPerson', name)` | `store.addPerson(name)` |
| `$store.commit('showSidebar', value)` | `store.showSidebar = value` |

## Remaining Components to Migrate

### Weight Module
- ✅ WeightTable.vue
- ✅ WeightContent.vue
- ✅ WeightSidebar.vue
- ⏳ WeightChart.vue
- ⏳ WeightBmi.vue
- ⏳ contentParts/TextResultsLooseWeight.vue
- ⏳ contentParts/TextResultsGainWeight.vue
- ⏳ contentParts/TextResultsNoData.vue
- ⏳ MixinBmi.js

### Feeling Module
- ⏳ FeelingContent.vue
- ⏳ FeelingTable.vue
- ⏳ FeelingSidebar.vue
- ⏳ FeelingChart.vue

### Measurement Module
- ⏳ MeasurementContent.vue
- ⏳ MeasurementTable.vue
- ⏳ MeasurementSidebar.vue
- ⏳ MeasurementChart.vue
- ⏳ MeasurementDetailChart.vue

### Sleep Module
- ⏳ SleepContent.vue
- ⏳ SleepTable.vue
- ⏳ SleepSidebar.vue
- ⏳ SleepChart.vue

### Smoking Module
- ⏳ SmokingContent.vue
- ⏳ SmokingTable.vue
- ⏳ SmokingSidebar.vue
- ⏳ SmokingChart.vue
- ⏳ SmokingSavedMoney.vue

### Activities Module
- ⏳ ActivitiesContent.vue
- ⏳ ActivitiesTable.vue
- ⏳ ActivitiesSidebar.vue
- ⏳ ActivitiesChart.vue

### Medication Module
- ⏳ MedicationContent.vue
- ⏳ MedicationTable.vue
- ⏳ MedicationPlanTable.vue

### Persons Module
- ✅ PersonsNavigation.vue
- ✅ PersonsContent.vue
- ⏳ PersonsSidebar.vue
- ⏳ SharingSidebar.vue

### Shared Components
- ✅ DataTable.vue
- ⏳ ModalItem.vue
- ⏳ TextEditor.vue
- ⏳ Chart.vue

## Testing Checklist

After migrating each component:

1. ✅ Component imports correctly
2. ✅ Store state is accessible
3. ✅ Store actions work correctly
4. ✅ Template bindings work
5. ✅ No console errors
6. ✅ Functionality matches Vue 2 version

## Notes

- All components can continue using Options API (no need to convert to Composition API)
- Pinia automatically makes state reactive, so `storeToRefs` is needed for computed properties
- Direct state mutations (like `store.showSidebar = true`) work in Pinia without mutations
- The old Vuex store file (`src/store/store.js`) should be removed once all components are migrated
