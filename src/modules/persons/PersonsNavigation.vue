<!--
	- @copyright Copyright (c) 2020 Florian Steffens <flost-dev@mailbox.org>
	-
	- @author Florian Steffens
	-
	- @license GNU AGPL version 3 or any later version
	-
	- This program is free software: you can redistribute it and/or modify
	- it under the terms of the GNU Affero General Public License as
	- published by the Free Software Foundation, either version 3 of the
	- License, or (at your option) any later version.
	-
	- This program is distributed in the hope that it will be useful,
	- but WITHOUT ANY WARRANTY; without even the implied warranty of
	- MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
	- GNU Affero General Public License for more details.
	-
	- You should have received a copy of the GNU Affero General Public License
	- along with this program. If not, see <http://www.gnu.org/licenses/>.
	-
	-->

<template>
	<NcAppNavigation>
		<template #list>
			<NcAppNavigationItem v-for="(p, index) in getPersons"
				:key="index"
				:title="p.name"
				:allow-collapse="true"
				:open="index === activePersonId"
				:editable="p.permissions['PERMISSION_MANAGE']"
				:edit-label="t('health-connect', 'Edit name')"
				:class="{'active-person': index === activePersonId}"
				@update:menuOpen="menuOpenPersonId = index"
				@update:title="personUpdateName"
				@click="handlePersonClick(index, $event)"
			>
				<template #icon>
					<IconPerson :size="20" />
				</template>
				<template v-if="p.permissions['PERMISSION_MANAGE']" #actions>
					<NcActionButton
						:aria-label="t('health-connect', 'Show details')"
						:close-after-click="true"
						icon="icon-details"
						@click="store.showSidebar = true; store.setActivePerson(index)"
					>
						{{ t('health-connect', 'Show details') }}
					</NcActionButton>
					<NcActionButton
						v-show="personsLength !== 1"
						:close-after-click="true"
						icon="icon-delete"
						@click="store.deletePerson(persons[menuOpenPersonId])"
					>
						{{ t('health-connect', 'Delete') }}
					</NcActionButton>
				</template>
				<NcAppNavigationItem
					v-if="p.enabledModuleWeight"
					:title="t('health-connect', 'Weight')"
					icon="icon-quota"
					:class="{'active-module': activeModule === 'weight' && index === activePersonId}"
					@click="handleModuleClick(index, 'weight', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleFeeling"
					:title="t('health-connect', 'Feeling')"
					icon="icon-category-monitoring"
					:class="{'active-module': activeModule === 'feeling' && index === activePersonId}"
					@click="handleModuleClick(index, 'feeling', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleMeasurement"
					:title="t('health-connect', 'Measurement')"
					icon="icon-home"
					:class="{'active-module': activeModule === 'measurement' && index === activePersonId}"
					@click="handleModuleClick(index, 'measurement', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleSleep"
					:title="t('health-connect', 'Sleep')"
					icon="icon-download"
					:class="{'active-module': activeModule === 'sleep' && index === activePersonId}"
					@click="handleModuleClick(index, 'sleep', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleSmoking"
					:title="t('health-connect', 'Smoking')"
					icon="icon-address"
					:class="{'active-module': activeModule === 'smoking' && index === activePersonId}"
					@click="handleModuleClick(index, 'smoking', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleActivities"
					:title="t('health-connect', 'Activities')"
					icon="icon-upload"
					:class="{'active-module': activeModule === 'activities' && index === activePersonId}"
					@click="handleModuleClick(index, 'activities', $event)"
				/>
				<NcAppNavigationItem
					v-if="p.enabledModuleMedicine"
					:title="t('health-connect', 'Medication')"
					icon="icon-public"
					:class="{'active-module': activeModule === 'medicine' && index === activePersonId}"
					@click="handleModuleClick(index, 'medicine', $event)"
				/>
			</NcAppNavigationItem>
			<NcAppNavigationNewItem
				:title="t('health-connect', 'New person')"
				@new-item="createPerson"
			>
				<template #icon>
					<IconPlus :size="20" />
				</template>
			</NcAppNavigationNewItem>
		</template>
		<template #footer>
			<NcAppNavigationSettings :title="t('health-connect', 'Information')">
				<NcAppNavigationItem
					:title="t('tables', 'Donations')"
					icon="icon-category-workflow"
					@click="openLink('https://github.com/datenangebot/health/wiki/Donations')"
				/>
			</NcAppNavigationSettings>
		</template>
	</NcAppNavigation>
</template>

<script>
import { NcAppNavigation, NcAppNavigationItem, NcActionButton, NcAppNavigationSettings, NcAppNavigationNewItem } from '@nextcloud/vue'
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import IconPlus from 'vue-material-design-icons/Plus.vue'
import IconPerson from 'vue-material-design-icons/Account.vue'

export default {
	name: 'PersonsNavigation',
	components: {
		NcAppNavigation,
		NcAppNavigationItem,
		NcActionButton,
		NcAppNavigationSettings,
		NcAppNavigationNewItem,
		IconPlus,
		IconPerson,
	},
	setup() {
		const store = useHealthStore()
		const { activePersonId, activeModule, showSidebar, persons, person, personsLength } = storeToRefs(store)
		
		return {
			store,
			activePersonId,
			activeModule,
			showSidebar,
			persons,
			person,
			personsLength,
		}
	},
	data() {
		return {
			menuOpenPersonId: 0,
			showNewPersonForm: false,
		}
	},
	computed: {
		getPersons() {
			return this.persons && this.persons.length > 0
				// eslint-disable-next-line vue/no-side-effects-in-computed-properties
				? this.persons.sort(function(a, b) { return a.id - b.id })
				: null
		},
	},
	methods: {
		handlePersonClick(index, event) {
			event?.stopPropagation()
			this.store.setActivePerson(index)
			this.store.setActiveModule('person')
		},
		handleModuleClick(index, module, event) {
			event?.stopPropagation()
			this.store.setActivePerson(index)
			this.store.setActiveModule(module)
		},
		openLink(link) {
			window.open(link, '_blank')
		},
		createPerson(name) {
			this.store.addPerson(name)
			this.store.showSidebar = true
		},
		personUpdateName(v) {
			this.store.setValue({ id: this.persons[this.menuOpenPersonId].id, key: 'name', value: v })
		},
		closeNewPersonForm() {
			this.$refs.newPersonName.value = ''
			this.showNewPersonForm = false
		},
	},
}
</script>
<style lang="scss" scoped>
	:deep(.active-person) {
		.app-navigation-entry-link {
			background-color: var(--color-primary-element-light);
			font-weight: 600;
		}
	}

	:deep(.active-module) {
		.app-navigation-entry-link {
			background-color: var(--color-primary-element);
			color: var(--color-primary-element-text);
			font-weight: 600;
		}
	}

	:deep(.app-navigation-entry-wrapper) {
		.app-navigation-entry-link {
			&:hover,
			&:focus {
				background-color: var(--color-background-hover);
			}
		}
	}
</style>
