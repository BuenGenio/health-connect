<template>
	<NcContent :class="{'icon-loading': initialLoading}" app-name="health-connect">
		<PersonsNavigation />
		<NcAppContent>
			<div class="content-menu-top-right">
				<NcActions v-if="canManage" :title="'Details'">
					<NcActionButton :aria-label="t('health-connect', 'Show sidebar')" icon="icon-menu-sidebar" @click="store.showSidebar = !showSidebar" />
				</NcActions>
			</div>
			<PersonsContent v-if="person && activeModule === 'person'" />
			<WeightContent v-else-if="person && activeModule === 'weight' && person.enabledModuleWeight" />
			<FeelingContent v-else-if="person && activeModule === 'feeling' && person.enabledModuleFeeling" />
			<MeasurementContent v-else-if="person && activeModule === 'measurement' && person.enabledModuleMeasurement" />
			<SleepContent v-else-if="person && activeModule === 'sleep' && person.enabledModuleSleep" />
			<SmokingContent v-else-if="person && activeModule === 'smoking' && person.enabledModuleSmoking" />
			<ActivitiesContent v-else-if="person && activeModule === 'activities' && person.enabledModuleActivities" />
			<MedicationContent v-else-if="person && activeModule === 'medicine' && person.enabledModuleMedicine" />
			<Startpage v-else />
		</NcAppContent>
		<Sidebar :loading="loading" />
	</NcContent>
</template>

<script>
import { NcContent, NcAppContent, NcActionButton, NcActions } from '@nextcloud/vue'
import PersonsNavigation from './modules/persons/PersonsNavigation.vue'
import WeightContent from './modules/weight/WeightContent.vue'
import FeelingContent from './modules/feeling/FeelingContent.vue'
import { useHealthStore } from './store/index.js'
import { storeToRefs } from 'pinia'
import PersonsContent from './modules/persons/PersonsContent.vue'
import SleepContent from './modules/sleep/SleepContent.vue'
import MeasurementContent from './modules/measurement/MeasurementContent.vue'
import SmokingContent from './modules/smoking/SmokingContent.vue'
import ActivitiesContent from './modules/activities/ActivitiesContent.vue'
import MedicationContent from './modules/medication/MedicationContent.vue'
import Sidebar from './Sidebar.vue'
import Startpage from './Startpage.vue'

export default {
	name: 'App',
	components: {
		Startpage,
		Sidebar,
		MeasurementContent,
		SleepContent,
		NcContent,
		NcAppContent,
		NcActionButton,
		NcActions,
		PersonsNavigation,
		WeightContent,
		FeelingContent,
		PersonsContent,
		SmokingContent,
		ActivitiesContent,
		MedicationContent,
	},
	setup() {
		const store = useHealthStore()
		const { activePersonId, activeModule, showSidebar, persons, initialLoading, person, canManage } = storeToRefs(store)
		
		return {
			store,
			activePersonId,
			activeModule,
			showSidebar,
			persons,
			initialLoading,
			person,
			canManage,
		}
	},
	data() {
		return {
			loading: true,
		}
	},
	async beforeMount() {
		this.loading = true
		await this.store.loadPersons()
		this.loading = false
	},
}
</script>
<style lang="scss">

	.app-content {
		padding-left: calc(var(--default-grid-baseline) * 6) !important;
		padding-right: calc(var(--default-grid-baseline) * 5) !important;
	}

	.content-wrapper *:after, .content-wrapper *:before{
		-webkit-box-sizing: border-box;
		-moz-box-sizing: border-box;
		box-sizing: border-box;
	}

	.row {
		// background-color: blueviolet;
		width: 100%;
	}

	.row.first-row {
		margin-top: calc(var(--default-grid-baseline) * 10);
	}

	.col-1 { width: 25%; }

	.col-2 { width: 50%; }

	.col-3 { width: 75%; }

	.col-4 { width: 100%; }

	[class*='col-'] {
		float: left;
		padding: 15px 15px 0;
		// border: 1px solid red;
		// background-color: aqua;
	}

	[class*='col-']:first-child {
		// padding-left: 0;
	}

	.floatReverse [class*='col-'] {
		float: right;
	}

	.row::after {
		content: '';
		clear: both;
		display: table;
	}

	@media only screen and (max-width: 1025px) {
		.hide-m {
			display: none;
		}

		.col-1 { width: 50%; }

		.col-3 { width: 100%; }

	}

	@media only screen and (max-width: 641px) {
		.hide-s {
			display: none;
		}

		.col-1 { width: 50%; }

		.col-2 { width: 100%; }

	}

	.content-wrapper {
		padding: 44px;
		min-height: 100%;
		background-color: var(--color-main-background);
	}

	.detailsMainInfo {
		padding: 10px;
	}

	.content-menu-top-right {
		position: fixed;
		right: 20px;
		z-index: 1001;
	}

	h2 {
		font-size: x-large;
	}

	h3 {
		font-size: 20px;
		margin-top: 40px;
	}

	h4 {
		font-size: large;
		font-weight: 300;
		margin-bottom: 20px;
		margin-top: 10px;
	}

	.h3-icon {
		background-position: left;
		padding-left: 20px;
		opacity: 0.4;
	}

	.content-wrapper h3:first-child {
		margin-top: 2px;
	}

	.content-wrapper span {
		opacity: .7;
		font-size: 0.8em;
		margin-left: 5px;
	}

	.app-sidebar-tabs h3 {
		border-bottom: 1px solid var(--color-border);
	}

	.green {
		color: var(--color-success);
	}

	.red {
		color: var(--color-error);
	}

</style>
