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
		<h2>
			{{ t('health-connect', 'Measurement', {}) }}
		</h2>

		<h3 v-if="!person.measurementChartDetail">
			{{ t('health-connect', 'Chart', {}) }}
		</h3>
		<h3 v-if="person.measurementChartDetail">
			{{ t('health-connect', 'Charts', {}) }}
		</h3>
		<h4 v-if="person.measurementChartDetail">
			{{ t('health-connect', 'Overall view', {}) }}
		</h4>
		<MeasurementChart
			v-if="!loading"
			:person="person"
			:data="measurementData"
		/>
		<div v-if="loading" class="icon-loading" />

		<h4 v-if="person.measurementChartDetail">
			{{ t('health-connect', 'Detail view', {}) }}
		</h4>
		<MeasurementDetailChart
			v-if="!loading && person.measurementChartDetail"
			:person="person"
			:data="measurementData"
		/>
		<div v-if="loading && person.measurementChartDetail" class="icon-loading" />

		<h3>{{ t('health-connect', 'Data', {}) }}</h3>
		<MeasurementTable
			v-if="!loading"
			:data="measurementData"
			:person="person"
		/>
		<div v-if="loading" class="icon-loading" />
	</div>
</template>

<script>
import { useHealthStore } from '../../store/index.js'
import { storeToRefs } from 'pinia'
import MeasurementTable from './MeasurementTable.vue'
import MeasurementChart from './MeasurementChart.vue'
import MeasurementDetailChart from './MeasurementDetailChart.vue'
import moment from '@nextcloud/moment'

export default {
	name: 'MeasurementContent',
	components: {
		MeasurementChart,
		MeasurementTable,
		MeasurementDetailChart,
	},
	setup() {
		const store = useHealthStore()
		const { activeModule, showSidebar, measurementDatasets, loading, person } = storeToRefs(store)
		
		return {
			activeModule,
			showSidebar,
			measurementDatasets,
			loading,
			person,
		}
	},
	computed: {
		measurementData() {
			return !this.measurementDatasets
				? null
				// eslint-disable-next-line vue/no-side-effects-in-computed-properties
				: this.measurementDatasets.sort(function(a, b) {
					return moment(b.datetime) - moment(a.datetime)
				})
		},
	},
}
</script>
