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
			:entity-name="t('health-connect', 'Activity')"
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
	name: 'ActivitiesTable',
	components: {
		DataTable,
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
	setup() {
		const store = useHealthStore()
		return {
			store,
		}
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
					name: t('health-connect', 'Burned calories'),
					columnId: 'calories',
					type: 'number',
					show: this.person.activitiesColumnCalories,
					suffix: ' ' + t('health-connect', 'kcal', {}),
				},
				{
					name: t('health-connect', 'Activity duration'),
					columnId: 'duration',
					type: 'number',
					show: this.person.activitiesColumnDuration,
					suffix: ' ' + t('health-connect', 'min.', {}),
				},
				{
					name: t('health-connect', 'Distance'),
					columnId: 'distance',
					type: 'number',
					show: this.person.activitiesColumnDistance,
					suffix: ' ' + (this.person.activitiesDistanceUnit ? this.person.activitiesDistanceUnit : ''),
				},
				{
					name: t('health-connect', 'Category'),
					columnId: 'category',
					type: 'select',
					options: [
						{ id: 0, label: t('health-connect', 'Running') },
						{ id: 1, label: t('health-connect', 'Yoga') },
						{ id: 2, label: t('health-connect', 'Gymnastics') },
						{ id: 3, label: t('health-connect', 'Climbing') },
						{ id: 4, label: t('health-connect', 'Fitness') },
						{ id: 5, label: t('health-connect', 'Workout') },
						{ id: 6, label: t('health-connect', 'Job') },
						{ id: 7, label: t('health-connect', 'Biking') },
						{ id: 8, label: t('health-connect', 'Swimming') },
						{ id: 9, label: t('health-connect', 'Walking') },
						{ id: 10, label: t('health-connect', 'Cardio') },
						{ id: 11, label: t('health-connect', 'Driving') },
						{ id: 12, label: t('health-connect', 'eSports') },
						{ id: 13, label: t('health-connect', 'Martial arts') },
						{ id: 14, label: t('health-connect', 'Team sports') },
						{ id: 15, label: t('health-connect', 'Sports with animals') },
						{ id: 16, label: t('health-connect', 'Adventure sports') },
						{ id: 17, label: t('health-connect', 'Mind sports') },
						{ id: 18, label: t('health-connect', 'Water sports') },
						{ id: 19, label: t('health-connect', 'Other') },
					],
					show: this.person.activitiesColumnCategory,
				},
				{
					name: t('health-connect', 'Feeling after activity'),
					columnId: 'feeling',
					type: 'select',
					options: [
						{ id: 0, label: t('health-connect', 'Fantastic', {}) },
						{ id: 1, label: t('health-connect', 'Good', {}) },
						{ id: 2, label: t('health-connect', 'Okay', {}) },
						{ id: 3, label: t('health-connect', 'Bad', {}) },
						{ id: 4, label: t('health-connect', 'Horrible', {}) },
					],
					show: this.person.activitiesColumnFeeling,
				},
				{
					name: t('health-connect', 'Training intensity'),
					columnId: 'intensity',
					type: 'select',
					options: [
						{ id: 0, label: t('health-connect', 'Low', {}) },
						{ id: 1, label: t('health-connect', 'Medium', {}) },
						{ id: 2, label: t('health-connect', 'High', {}) },
						{ id: 3, label: t('health-connect', 'Very high', {}) },
					],
					show: this.person.activitiesColumnIntensity,
				},
				{
					name: t('health-connect', 'Comment'),
					columnId: 'comment',
					type: 'longtext',
					show: true,
				},
			]
		},
	},
	methods: {
		addItem(item) {
			// console.debug('add item', item)
			this.store.activitiesDatasetsAppend(item)
		},
		updateItem(item) {
			console.debug('update item', item)
			this.store.activitiesDatasetsUpdate(item)
		},
		deleteItem(item) {
			// console.debug('delete item', item)
			this.store.activitiesDatasetsDelete(item)
		},
	},
}
</script>
