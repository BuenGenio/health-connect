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
			:entity-name="t('health-connect', 'sleep dataset')"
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
	name: 'SleepTable',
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
					name: t('health-connect', 'Asleep'),
					columnId: 'asleep',
					type: 'datetime',
					show: true,
					default() {
						return moment().format('YYYY-MM-DDTHH:mm')
					},
				},
				{
					name: t('health-connect', 'Wakeup'),
					columnId: 'wakeup',
					type: 'datetime',
					show: true,
					default() {
						return moment().format('YYYY-MM-DDTHH:mm')
					},
				},
				{
					name: t('health-connect', 'Duration'),
					columnId: 'duration',
					type: 'calculate',
					show: true,
					calc(dataset) {
						if (!dataset || !dataset.asleep || !dataset.wakeup) {
							return ''
						}
						const start = moment(dataset.asleep)
						const end = moment(dataset.wakeup)
						if (end > start) {
							let duration = moment.duration(end.diff(start))
							if ('durationWakeups' in dataset && dataset.durationWakeups) {
								duration = duration.subtract(dataset.durationWakeups, 'minutes')
								if (!duration.isValid()) {
									console.debug('duration is not valid', duration)
									return ''
								}
							}
							let text = ''
							if (duration._data.days > 0) {
								if (text !== '') {
									text = text + ' '
								}
								text = text + n('health-connect', '%nd', '%nd', duration._data.days)
							}
							if (duration._data.hours > 0) {
								if (text !== '') {
									text = text + ' '
								}
								text = text + n('health-connect', '%nh', '%nh', duration._data.hours)
							}
							if (duration._data.minutes > 0) {
								if (text !== '') {
									text = text + ' '
								}
								text = text + n('health-connect', '%nmin', '%nmin', duration._data.minutes)
							}
							return text
						} else {
							// console.debug('error', { start: start, end: end })
							return ''
						}
					},
				},
				{
					name: t('health-connect', 'Quality'),
					columnId: 'quality',
					type: 'select',
					show: this.person.sleepColumnQuality,
					options: [
						{ id: 0, label: t('health-connect', 'Perfect', {}) },
						{ id: 1, label: t('health-connect', 'Fine', {}) },
						{ id: 2, label: t('health-connect', 'Okay', {}) },
						{ id: 3, label: t('health-connect', 'Low', {}) },
						{ id: 4, label: t('health-connect', 'Very low', {}) },
					],
				},
				{
					name: t('health-connect', 'Counted wakeups'),
					columnId: 'countedWakeups',
					type: 'number',
					show: this.person.sleepColumnWakeups,
				},
				{
					name: t('health-connect', 'Duration wakeups (minutes)'),
					columnId: 'durationWakeups',
					type: 'number',
					show: this.person.sleepColumnWakeups,
				},
				{
					name: t('health-connect', 'Comment'),
					columnId: 'comment',
					type: 'longtext',
					show: true,
					placeholder: t('health-connect', 'Give some comment, if you want...', {}),
					maxlength: 1000,
				},
			]
		},
	},
	methods: {
		addItem(item) {
			// console.debug('add item', item)
			this.store.sleepDatasetsAppend(item)
		},
		updateItem(item) {
			// console.debug('update item', item)
			this.store.sleepDatasetsUpdate(item)
		},
		deleteItem(item) {
			// console.debug('delete item', item)
			this.store.sleepDatasetsDelete(item)
		},
	},
}
</script>
