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
			:checked="person.sleepColumnQuality"
			@change="store.setValue({ key: 'sleepColumnQuality', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Quality', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.sleepColumnWakeups"
			@change="store.setValue({ key: 'sleepColumnWakeups', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Wakeups', {}) }}
		</NcActionCheckbox>
	</ul>
</template>

<script>
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import { NcActionCheckbox } from '@nextcloud/vue'

export default {
	name: 'SleepSidebar',
	components: {
		NcActionCheckbox,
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
</style>
