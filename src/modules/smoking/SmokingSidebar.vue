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
		<li><h3>{{ t('health-connect', 'General settings', {}) }}</h3></li>
		<li><h4>{{ t('health-connect', 'Price for a cigarette') }}{{ person.currency ? ' [' + person.currency + ']' : '' }}</h4></li>
		<NcActionInput
			type="number"
			step="0.1"
			:value="person.smokingPrice"
			icon="icon-category-customization"
			@submit="store.setValue({ key: 'smokingPrice', value: $event.target[1].value })"
		/>
		<li><h4>{{ t('health-connect', 'Starting with how many cigarettes a day') }}</h4></li>
		<NcActionInput
			type="number"
			:value="person.smokingStartValue"
			icon="icon-category-customization"
			@submit="store.setValue({ key: 'smokingStartValue', value: $event.target[1].value })"
		/>
		<li><h4>{{ t('health-connect', 'Goal cigarettes per day') }}</h4></li>
		<NcActionInput
			type="number"
			:value="person.smokingGoal"
			icon="icon-category-customization"
			@submit="store.setValue({ key: 'smokingGoal', value: $event.target[1].value })"
		/>

		<li><h3>{{ t('health-connect', 'Column selection', {}) }}</h3></li>
		<NcActionCheckbox
			:checked="person.smokingColumnCigarettes"
			@change="store.setValue({ key: 'smokingColumnCigarettes', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Cigarettes', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.smokingColumnDesireLevel"
			@change="store.setValue({ key: 'smokingColumnDesireLevel', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Desire level', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.smokingColumnSavedMoney"
			@change="store.setValue({ key: 'smokingColumnSavedMoney', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Saved money', {}) }}
		</NcActionCheckbox>
		<div v-if="!person.smokingPrice" class="input-hint">
			{{ t('health-connect', 'Please set a price to calculate saved money.', {}) }}
		</div>
		<div v-if="!person.smokingStartValue" class="input-hint">
			{{ t('health-connect', 'Please set the number of cigarettes a day you are starting with to calculate saved money.', {}) }}
		</div>
	</ul>
</template>

<script>
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import { NcActionCheckbox } from '@nextcloud/vue'
import { NcActionInput } from '@nextcloud/vue'

export default {
	name: 'SmokingSidebar',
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
