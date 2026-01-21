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
	<ul>
		<li><h3>{{ t('health-connect', 'Column selection', {}) }}</h3></li>
		<NcActionCheckbox
			:checked="person.activitiesColumnCalories"
			@change="store.setValue({ key: 'activitiesColumnCalories', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Burned calories', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.activitiesColumnDuration"
			@change="store.setValue({ key: 'activitiesColumnDuration', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Activity duration [minutes]', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.activitiesColumnCategory"
			@change="store.setValue({ key: 'activitiesColumnCategory', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Category', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.activitiesColumnFeeling"
			@change="store.setValue({ key: 'activitiesColumnFeeling', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Feeling after the activity', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.activitiesColumnIntensity"
			@change="store.setValue({ key: 'activitiesColumnIntensity', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Activity intensity', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.activitiesColumnDistance"
			@change="store.setValue({ key: 'activitiesColumnDistance', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Distance', {}) }}
		</NcActionCheckbox>
		<li><h4>{{ t('health-connect', 'Unit for distance', {}) }}</h4></li>
		<NcActionInput
			type="text"
			:value="person.activitiesDistanceUnit"
			icon="icon-category-customization"
			@submit="updateDistanceUnit"
		/>
	</ul>
</template>

<script>
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import { NcActionCheckbox } from '@nextcloud/vue'
import { NcActionInput } from '@nextcloud/vue'

export default {
	name: 'ActivitiesSidebar',
	components: {
		NcActionCheckbox,
		NcActionInput,
	},
	setup() {
		const store = useHealthStore()
		const { activeModule, showSidebar, person } = storeToRefs(store)
		
		return {
			store,
			activeModule,
			showSidebar,
			person,
		}
	},
	methods: {
		updateDistanceUnit(e) {
			this.store.setValue({ key: 'activitiesDistanceUnit', value: e.target[1].value })
		},
	},
}
</script>
<style lang="scss" scoped>
	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		margin: 0;
		padding: 0;
	}

	li h3 {
		margin-top: 20px;
		margin-bottom: 10px;
		padding-bottom: 8px;
		border-bottom: 1px solid var(--color-border);
		font-weight: 600;
	}

	li h4 {
		margin-top: 16px;
		margin-bottom: 8px;
		font-weight: 500;
	}

	.input-hint {
		color: var(--color-text-lighter);
		margin-left: 45px;
		font-weight: 200;
	}
</style>
