import { Line } from 'vue-chartjs'

export default {
	name: 'LineChart',
	extends: Line,
	props: {
		data: {
			type: Object,
			required: true,
		},
		options: {
			type: Object,
			default: null,
		},
	},
	mounted() {
		this.renderChart(this.data, this.options)
	},
	watch: {
		data: {
			handler() {
				this.renderChart(this.data, this.options)
			},
			deep: true,
		},
		options: {
			handler() {
				this.renderChart(this.data, this.options)
			},
			deep: true,
		},
	},
}
