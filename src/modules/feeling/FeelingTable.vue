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
	<div>
		<DataTable
			:data="data"
			:header="headerDefinition"
			:entity-name="t('health-connect', 'feeling dataset')"
			@addItem="addItem"
			@updateItem="updateItem"
			@deleteItem="deleteItem"
		/>
	</div>
</template>

<script>
import DataTable from '../../shared/DataTable.vue'
import moment from '@nextcloud/moment'
import { useHealthStore } from '../../store/index.js'

export default {
	name: 'FeelingTable',
	components: {
		DataTable,
	},
	setup() {
		const store = useHealthStore()
		return {
			store,
		}
	},
	props: {
		data: {
			type: Array,
			default: null,
		},
		person: {
			type: Object,
			default: null,
		},
	},
	computed: {
		headerDefinition() {
			return [
				{
					name: t('health-connect', 'Date'),
					columnId: 'datetime',
					type: 'datetime',
					show: true,
					default() {
						return moment().format('YYYY-MM-DDTHH:mm')
					},
				},
				{
					name: t('health-connect', 'Mood'),
					columnId: 'mood',
					type: 'select',
					show: this.person.feelingColumnMood,
					options: [
						{ id: 0, label: t('health-connect', 'Fantastic', {}) },
						{ id: 1, label: t('health-connect', 'Good', {}) },
						{ id: 2, label: t('health-connect', 'Okay', {}) },
						{ id: 3, label: t('health-connect', 'Bad', {}) },
						{ id: 4, label: t('health-connect', 'Horrible', {}) },
					],
				},
				{
					name: t('health-connect', 'Sadness level'),
					columnId: 'sadnessLevel',
					type: 'select',
					show: this.person.feelingColumnSadnessLevel,
					options: [
						{ id: 0, label: t('health-connect', 'None', {}) },
						{ id: 1, label: t('health-connect', 'Low', {}) },
						{ id: 2, label: t('health-connect', 'Medium', {}) },
						{ id: 3, label: t('health-connect', 'High', {}) },
					],
				},
				{
					name: t('health-connect', 'Symptoms'),
					columnId: 'symptoms',
					show: this.person.feelingColumnSymptoms,
					type: 'multiselect',
					options: [
						t('health-connect', 'Fatigue', {}),
						t('health-connect', 'No Appetite', {}),
						t('health-connect', 'Overeating', {}),
						t('health-connect', 'Repeated thoughts (Rumination)', {}),
						t('health-connect', 'Unmotivated', {}),
						t('health-connect', 'Irritable', {}),
						t('health-connect', 'Lack of Concentration', {}),
						t('health-connect', 'Anxiety', {}),
						t('health-connect', 'Isolation self from others', {}),
						t('health-connect', 'Thoughts of death/suicide', {}),
						t('health-connect', 'Feeling hopeless', {}),
						t('health-connect', 'Feeling worthless', {}),
						t('health-connect', 'Indecisive', {}),
					],
				},
				{
					name: t('health-connect', 'Attacks'),
					columnId: 'attacks',
					show: this.person.feelingColumnAttacks,
					type: 'multiselect',
					options: [
						t('health-connect', 'Panic attack', {}),
						t('health-connect', 'Fit of rage', {}),
						t('health-connect', 'Asthma attack', {}),
					],
				},
				{
					name: t('health-connect', 'Medication'),
					columnId: 'medication',
					type: 'longtext',
					show: this.person.feelingColumnMedication,
					placeholder: t('health-connect', 'What medicine did you take?', {}),
				},
				{
					name: t('health-connect', 'Pain'),
					columnId: 'pain',
					type: 'select',
					show: this.person.feelingColumnPain,
					options: [
						{ id: 0, label: t('health-connect', 'No pain', {}) },
						{ id: 1, label: t('health-connect', 'Very Mild', {}) },
						{ id: 2, label: t('health-connect', 'Discomforting', {}) },
						{ id: 3, label: t('health-connect', 'Tolerable', {}) },
						{ id: 4, label: t('health-connect', 'Distressing', {}) },
						{ id: 5, label: t('health-connect', 'Very Distressing', {}) },
						{ id: 6, label: t('health-connect', 'Intense', {}) },
						{ id: 7, label: t('health-connect', 'Very intense', {}) },
						{ id: 8, label: t('health-connect', 'Utterly Horrible', {}) },
						{ id: 9, label: t('health-connect', 'Excruciating', {}) },
						{ id: 10, label: t('health-connect', 'Unimaginable', {}) },
					],
				},
				{
					name: t('health-connect', 'Energy'),
					columnId: 'energy',
					type: 'select',
					show: this.person.feelingColumnEnergy,
					options: [
						{ id: 0, label: t('health-connect', 'Bedridden', {}) },
						{ id: 1, label: t('health-connect', 'Very low', {}) },
						{ id: 2, label: t('health-connect', 'Low', {}) },
						{ id: 3, label: t('health-connect', 'Somewhat low', {}) },
						{ id: 4, label: t('health-connect', 'Below normal', {}) },
						{ id: 5, label: t('health-connect', 'Normal', {}) },
						{ id: 6, label: t('health-connect', 'Above normal', {}) },
						{ id: 7, label: t('health-connect', 'Somewhat high', {}) },
						{ id: 8, label: t('health-connect', 'High', {}) },
						{ id: 9, label: t('health-connect', 'Very high', {}) },
						{ id: 10, label: t('health-connect', 'Indescribable', {}) },
					],
				},
				{
					name: t('health-connect', 'Comment'),
					columnId: 'comment',
					type: 'longtext',
					show: true,
					placeholder: t('health-connect', 'Give some comment, if you want …', {}),
					maxlength: 1000,
				},
			]
		},
	},
	methods: {
		addItem(item) {
			// console.debug('add item', item)
			this.store.feelingDatasetsAppend(item)
		},
		updateItem(item) {
			console.debug('update item', item)
			this.store.feelingDatasetsUpdate(item)
		},
		deleteItem(item) {
			// console.debug('delete item', item)
			this.store.feelingDatasetsDelete(item)
		},
	},
}
</script>
