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
		<li><h3>{{ t('health-connect', 'General settings') }}</h3></li>
		<li><h4>{{ t('health-connect', 'Age') }}</h4></li>
		<NcActionInput
			type="number"
			:value="person.age"
			icon="icon-user"
			@submit="updateAge"
		/>
		<li><h4>{{ t('health-connect', 'Height') }}<span>{{ t('health-connect', 'in cm') }}</span></h4></li>
		<NcActionInput
			type="number"
			:value="person.size"
			icon="icon-fullscreen"
			@submit="updateSize"
		/>
		<li><h4>{{ t('health-connect', 'Sex') }}</h4></li>
		<NcActionRadio
			name="sex"
			value="female"
			:checked="person.sex === 'female'"
			@change="updateSex('female')"
		>
			{{ t('health-connect', 'female') }}
		</NcActionRadio>
		<NcActionRadio
			name="sex"
			value="male"
			:checked="person.sex === 'male'"
			@change="updateSex('male')"
		>
			{{ t('health-connect', 'male') }}
		</NcActionRadio>
		<li><h4>{{ t('health-connect', 'Currency') }}</h4></li>
		<NcActionInput
			:value="person.currency"
			icon="icon-rename"
			@submit="store.setValue({ key: 'currency', value: $event.target[1].value })"
		/>
		<li><h3>{{ t('health-connect', 'Manage modules') }}</h3></li>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleWeight"
			value="weight"
			@change="store.setValue({ key: 'enabledModuleWeight', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Weight') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleFeeling"
			value="feeling"
			@change="store.setValue({ key: 'enabledModuleFeeling', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Feeling') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleMeasurement"
			value="measurement"
			@change="store.setValue({ key: 'enabledModuleMeasurement', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Measurement') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleActivities"
			value="activities"
			@change="store.setValue({ key: 'enabledModuleActivities', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Activities') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person && false"
			:checked="person.enabledModuleBreaks"
			value="breaks"
			@change="store.setValue({ key: 'enabledModuleBreaks', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Breaks') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleMedicine"
			value="medicine"
			@change="store.setValue({ key: 'enabledModuleMedicine', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Medication') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person && false"
			:checked="person.enabledModuleActivities"
			value="activities"
			@change="store.setValue({ key: 'enabledModuleActivities', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Activities') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleSleep"
			value="sleep"
			@change="store.setValue({ key: 'enabledModuleSleep', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Sleep') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person && false"
			:checked="person.enabledModuleNutrition"
			value="nutrition"
			@change="store.setValue({ key: 'enabledModuleNutrition', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Nutrition') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			v-if="person"
			:checked="person.enabledModuleSmoking"
			value="smoking"
			@change="store.setValue({ key: 'enabledModuleSmoking', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Smoking') }}
		</NcActionCheckbox>
	</ul>
</template>

<script>
import { NcActionRadio } from '@nextcloud/vue'
import { NcActionCheckbox } from '@nextcloud/vue'
import { NcActionInput } from '@nextcloud/vue'
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'

export default {
	name: 'PersonsSidebar',
	components: {
		NcActionCheckbox,
		NcActionRadio,
		NcActionInput,
	},
	setup() {
		const store = useHealthStore()
		const { activeModule, showSidebar, persons, person } = storeToRefs(store)
		
		return {
			store,
			activeModule,
			showSidebar,
			persons,
			person,
		}
	},
	methods: {
		updateAge(e) {
			this.store.setValue({ key: 'age', value: e.target[1].value })
		},
		updateSize(e) {
			this.store.setValue({ key: 'size', value: e.target[1].value })
		},
		updateSex(sex) {
			this.store.setValue({ key: 'sex', value: sex })
		},
	},
}
</script>
<style lang="scss">
	.textarea-sidebar {
		padding-right: 14px;
	}

	textarea {
		height: 100px;
		width: 100%;
	}

	.subli {
		border-left: 5px solid var(--color-border);
		border-top: 5px solid var(--color-border);
		padding-left: 8px;
	}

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

	h4 span {
		opacity: .7;
		font-size: 0.8em;
		margin-left: 5px;
	}
</style>
