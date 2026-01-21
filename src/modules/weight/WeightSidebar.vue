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
			:checked="person.weightColumnWeight"
			@change="store.setValue({ key: 'weightColumnWeight', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Weight', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnBmi"
			@change="store.setValue({ key: 'weightColumnBmi', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Body mass index (BMI)', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnBodyfat"
			@change="store.setValue({ key: 'weightColumnBodyfat', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Bodyfat', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnMeasurement"
			@change="store.setValue({ key: 'weightColumnMeasurement', value: $event.target.checked })"
		>
			{{ person.weightMeasurementName ? person.weightMeasurementName : t('health-connect', 'Custom measurement') }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnWaistSize"
			@change="store.setValue({ key: 'weightColumnWaistSize', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Waist size', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnHipSize"
			@change="store.setValue({ key: 'weightColumnHipSize', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Hip size', {}) }}
		</NcActionCheckbox>
		<NcActionCheckbox
			:checked="person.weightColumnMusclePart"
			@change="store.setValue({ key: 'weightColumnMusclePart', value: $event.target.checked })"
		>
			{{ t('health-connect', 'Muscle part', {}) }}
		</NcActionCheckbox>

		<li><h3>{{ t('health-connect', 'General settings', {}) }}</h3></li>
		<li><h4>{{ t('health-connect', 'Unit for weight', {}) }}</h4></li>
		<NcActionInput
			type="text"
			:value="person.weightUnit"
			icon="icon-category-customization"
			@submit="updateWeightUnit"
		/>
		<li>
			<h4>
				{{ t('health-connect', 'Custom column name', {}) }}<span><br>{{ t('health-connect', 'What else do you want to track? Set here a name and you can add data in the data-table. The values have to be numbers. Please do not forget to activate the column in the column selections.', {}) }}</span>
			</h4>
		</li>
		<NcActionInput
			type="text"
			:value="person.weightMeasurementName"
			icon="icon-rename"
			@submit="updateMeasurementName"
		/>
		<li>
			<h3 class="toggable"
				@click="showTargetOptions = !showTargetOptions"
			>
				{{ t('health-connect', 'Target', {}) }}
			</h3>
		</li>
		<li>
			<h4>
				{{ t('health-connect', 'Weight target') }}
				<span>
					{{ t('health-connect', 'in {unit}', { unit: person.weightUnit }) }}
					<br>
					{{ t('health-connect', 'Leave blank for none.') }}
				</span>
			</h4>
		</li>
		<NcActionInput
			type="number"
			:value="person.weightTarget"
			icon="icon-category-monitoring"
			@submit="updateWeightTarget"
		/>
		<li>
			<h4>
				{{ t('health-connect', 'Weight target initial weight') }}
				<span>
					{{ t('health-connect', 'in {unit}', { unit: person.weightUnit }) }}
					<br>
					{{ t('health-connect', 'This is your reference weight for the target.') }}
				</span>
			</h4>
		</li>
		<NcActionInput
			type="number"
			:value="(person.weightTargetInitialWeight !== null )? person.weightTargetInitialWeight: ''"
			icon="icon-quota"
			@submit="updateWeightTargetInitialWeight"
		/>
		<li>
			<h4>
				{{ t('health-connect', 'Weight target bounty', {}) }}
			</h4>
		</li>
		<div class="textarea-sidebar">
			<textarea ref="weightTargetBounty" :value="person.weightTargetBounty" :placeholder="t('health-connect', 'Add some bounty to motivate yourself, if you like to.', {})" />
		</div>
		<button
			@click="updateWeightTargetBounty"
		>
			{{ t('health-connect', 'Save bounty', {}) }}
		</button>
	</ul>
</template>

<script>
import { NcActionInput } from '@nextcloud/vue'
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import { NcActionCheckbox } from '@nextcloud/vue'

export default {
	name: 'WeightSidebar',
	components: {
		NcActionInput,
		NcActionCheckbox,
	},
	computed: {
		...mapState(['activeModule', 'showSidebar']),
		...mapGetters(['person']),
	},
	methods: {
		updateWeightUnit(e) {
			this.store.setValue({ key: 'weightUnit', value: e.target[1].value })
		},
		updateWeightTarget(e) {
			this.store.setValue({ key: 'weightTarget', value: e.target[1].value })
		},
		updateWeightTargetInitialWeight(e) {
			this.store.setValue({ key: 'weightTargetInitialWeight', value: e.target[1].value })
		},
		updateMeasurementName(e) {
			this.store.setValue({ key: 'weightMeasurementName', value: e.target[1].value })
		},
		updateWeightTargetBounty() {
			this.store.setValue({ key: 'weightTargetBounty', value: this.$refs.weightTargetBounty.value })
		},
	},
}
</script>
