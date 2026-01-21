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
		<div
			v-if="data && data.length > 0 && definition"
			class="chartDataRangeSelector"
		>
			<select
				v-if="!isDetailRange"
				id="rangeDays"
				v-model="range"
				name="range"
			>
				<option value="week">
					{{ t('health-connect', 'Last week') }}
				</option>
				<option value="month">
					{{ t('health-connect', 'Last month') }}
				</option>
				<option value="year">
					{{ t('health-connect', 'Last year') }}
				</option>
				<option value="all">
					{{ t('health-connect', 'Show all') }}
				</option>
			</select>
			<select
				v-if="isDetailRange"
				id="rangeHours"
				v-model="range"
				name="range"
			>
				<option value="1hour">
					{{ t('health-connect', 'Last hour') }}
				</option>
				<option value="4hours">
					{{ t('health-connect', 'Last 4 hours') }}
				</option>
				<option value="12hours">
					{{ t('health-connect', 'Last 12 hours') }}
				</option>
				<option value="24hours">
					{{ t('health-connect', 'Last 24 hours') }}
				</option>
				<option value="48hours">
					{{ t('health-connect', 'Last 48 hours') }}
				</option>
			</select>
			<ul>
				<NcActionCheckbox
					:checked="axisScaleRelative"
					@update:checked="axisScaleRelative = $event"
				>
					{{ t('health-connect', 'Only show relative values on y-axis.') }}
				</NcActionCheckbox>
			</ul>
		</div>
		<Line
			v-if="data && data.length > 0 && definition && chartType === 'line'"
			:data="getChartData"
			:style="chartStyle"
			:options="getOptions"
		/>
		<NcEmptyContent
			v-if="!data || data.length === 0 || !definition"
			:title="t('health-connect', 'No data for a chart')"
		>
			<template #icon>
				<ChartLine />
			</template>
			<template #action>
				{{ t('health-connect', 'More than one dataset is required.') }}<br>
				<span v-if="data.length > 1">{{ t('health-connect', 'You selected to show only data from: {range}.', {range: range}) }}</span>
			</template>
		</NcEmptyContent>
	</div>
</template>

<script>
import { Line } from 'vue-chartjs'
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	BarElement,
	BarController,
	Title,
	Tooltip,
	Legend,
	TimeScale,
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import { NcEmptyContent } from '@nextcloud/vue'
import moment from '@nextcloud/moment'
import { NcActionCheckbox } from '@nextcloud/vue'
import ChartLine from 'vue-material-design-icons/ChartLine.vue'

// Register Chart.js components
ChartJS.register(
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	BarElement,
	BarController,
	Title,
	Tooltip,
	Legend,
	TimeScale
)

export default {
	name: 'Chart',
	components: {
		ChartLine,
		Line,
		NcEmptyContent,
		NcActionCheckbox,
	},
	props: {
		chartType: {
			type: String,
			default: 'line', // only line charts for now!
		},
		data: {
			type: Array,
			default: null,
		},
		definition: {
			type: Array,
			default: null,
		},
		options: {
			type: Object,
			default: null,
		},
		rangeDefinition: {
			type: String,
			default: 'month',
		},
		chartStyle: {
			type: Object,
			default: null,
		},
	},
	data() {
		return {
			range: this.rangeDefinition,
			axisScaleRelative: false,
		}
	},
	computed: {
		getOptions() {
			if (!this.options) {
				return {}
			}
			// Convert Chart.js v2/v3 format (scales.xAxes/yAxes arrays) to v4 format
			const options = JSON.parse(JSON.stringify(this.options)) // Deep clone
			
			if (options.scales) {
				// Convert xAxes array to v4 format (scales.x)
				if (options.scales.xAxes && Array.isArray(options.scales.xAxes) && options.scales.xAxes.length > 0) {
					const xAxis = { ...options.scales.xAxes[0] }
					// Convert gridLines to grid in v4
					if (xAxis.gridLines) {
						xAxis.grid = xAxis.gridLines
						delete xAxis.gridLines
					}
					// Convert time config for Chart.js v4
					if (xAxis.type === 'time' && xAxis.time) {
						// Chart.js v4 uses adapters config
						if (!xAxis.adapters) {
							xAxis.adapters = {}
						}
						// Preserve time config
						xAxis.time = { ...xAxis.time }
					}
					options.scales.x = xAxis
					delete options.scales.xAxes
				}
				
				// Convert yAxes array to v4 format
				if (options.scales.yAxes && Array.isArray(options.scales.yAxes)) {
					const axesIds = {}
					this.getChartData.datasets.forEach(item => {
						if ('yAxisID' in item) {
							axesIds[item.yAxisID] = true
						}
					})
					
					// Convert yAxes array to v4 format (scales.y or scales[axisId])
					options.scales.yAxes.forEach((axis) => {
						if (axis.id && axesIds[axis.id]) {
							// Convert axis config
							const axisConfig = { ...axis }
							if (!axisConfig.ticks) {
								axisConfig.ticks = {}
							}
							// Chart.js v4: beginAtZero is still supported
							if (!this.axisScaleRelative) {
								axisConfig.ticks.beginAtZero = true
							} else {
								axisConfig.ticks.beginAtZero = false
							}
							
							// Convert gridLines to grid in v4
							if (axisConfig.gridLines) {
								axisConfig.grid = axisConfig.gridLines
								delete axisConfig.gridLines
							}
							
							// In v4, axes are defined directly on scales with their id as key
							options.scales[axis.id] = axisConfig
						}
					})
					
					// Remove old yAxes array
					delete options.scales.yAxes
				} else if (options.scales.y) {
					// Already in v4 format, just update beginAtZero
					if (!options.scales.y.ticks) {
						options.scales.y.ticks = {}
					}
					if (!this.axisScaleRelative) {
						options.scales.y.ticks.beginAtZero = true
					} else {
						options.scales.y.ticks.beginAtZero = false
					}
				}
			}
			
			return options
		},
		getChartData() {
			if (!this.definition || !this.data) {
				return { datasets: [] }
			}

			const data = {}
			this.data.forEach(d => {
				this.definition.forEach(def => {
					if (!data[def.columnId]) {
						data[def.columnId] = []
					}

					if (def.valueId === 'static' && d[def.timeId] && this.isInTimeRange(d[def.timeId]) && def.show) {
						// Convert moment to Date for Chart.js v4 with date-fns adapter
						const timeValue = moment(d[def.timeId]).toDate()
						data[def.columnId].push({
							t: timeValue,
							y: typeof def.getValueY === 'function' ? def.getValueY() : def.getValueY,
						})
					} else if (def.valueId === 'calculate' && d[def.timeId] && this.isInTimeRange(d[def.timeId]) && def.show) {
						// Convert moment to Date for Chart.js v4 with date-fns adapter
						const timeValue = moment(d[def.timeId]).toDate()
						data[def.columnId].push({
							t: timeValue,
							y: def.getValueY(d),
						})
					} else if (def.valueId !== 'calculate' && def.valueId !== 'static' && d[def.timeId] && !Number.isNaN(d[def.valueId]) && this.isInTimeRange(d[def.timeId]) && def.show) {
						// Convert moment to Date for Chart.js v4 with date-fns adapter
						const timeValue = moment(d[def.timeId]).toDate()
						data[def.columnId].push({
							t: timeValue,
							y: def.getValueY(d[def.valueId]),
						})
					}

					// eslint-disable-next-line no-tabs
					/*	if (def.show && this.isInTimeRange(d[def.timeId])) {
							console.debug('try to add value', {
								def,
								data: d,
								valueId: def.valueId,
								x: d[def.timeId],
								isNumber: !Number.isNaN(d[def.valueId]),
								isInTimeRange: this.isInTimeRange(d[def.timeId]),
								show: def.show,
								y: def.getValueY,
							})
						console.debug('error for including data', { data: d[def.columnId], columnId: def.columnId })
						console.debug('---')
					} */
				})
			})

			const result = {
				datasets: [],
			}
			this.definition.forEach(set => {
				const push = {
					label: set.title,
					data: data[set.columnId] ? data[set.columnId] : [],
				}
				if ('backgroundColor' in set) { push.backgroundColor = set.backgroundColor }
				if ('borderColor' in set) { push.borderColor = set.borderColor }
				if ('borderDash' in set) { push.borderDash = set.borderDash }
				if ('borderWidth' in set) { push.borderWidth = set.borderWidth }
				if ('fill' in set) { push.fill = set.fill }
				if ('type' in set) { push.type = set.type }
				if ('axesId' in set) { push.yAxisID = set.axesId }

				if (set.show) {
					result.datasets.push(push)
				}
			})

			return result
		},
		isDetailRange() {
			return !(this.rangeDefinition === 'week' || this.rangeDefinition === 'month' || this.rangeDefinition === 'year')
		},
		rangeDays() {
			if (this.range === 'week') {
				return 7
			} else if (this.range === 'month') {
				return 31
			} else if (this.range === 'year') {
				return 365
			} else {
				return -1
			}
		},
		rangeHours() {
			if (this.range === '1hour') {
				return 1
			} else if (this.range === '4hours') {
				return 4
			} else if (this.range === '12hours') {
				return 12
			} else if (this.range === '24hours') {
				return 24
			} else if (this.range === '48hours') {
				return 48
			} else {
				return -1
			}
		},
	},
	watch: {
		options: {
			handler() {
				// Options changed - chart will reactively update
			},
			deep: true,
		},
	},
	methods: {
		isInTimeRange(date) {
			if (this.rangeDays !== -1 && !this.isDetailRange) {
				return Math.abs(moment(date).diff(moment(), 'days')) <= this.rangeDays
			} else if (this.rangeHours !== -1 && this.isDetailRange) {
				return Math.abs(moment(date).diff(moment(), 'hours')) <= this.rangeHours
			} else {
				return true
			}
		},
	},
}
</script>
<style lang="scss" scoped>
	.empty-content {
		margin-top: 0 !important;
		margin-bottom: 20px;
	}

	select {
		margin-bottom: 15px;
	}
</style>
