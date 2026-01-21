<template>
	<NcAppSidebar
		v-show="showSidebar"
		v-if="person && !loading && canManage"
		:title="person.name"
		:subtitle="t('health-connect', 'Created at {creationTime}', { creationTime: formatMyDate(person.insertTime) })"
		@close="store.showSidebar = false"
	>
		<NcAppSidebarTab
			id="person"
			:name="t('health-connect', 'Person')"
			:order="0"
		>
			<template #icon>
				<span class="icon-user"></span>
			</template>
			<PersonsSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			id="sharing"
			:name="t('health-connect', 'Share')"
			:order="0.5"
		>
			<template #icon>
				<span class="icon-share"></span>
			</template>
			<SharingSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleWeight"
			id="weight"
			:name="t('health-connect', 'Weight')"
			:order="1"
		>
			<template #icon>
				<span class="icon-quota"></span>
			</template>
			<WeightSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleFeeling"
			id="feeling"
			:name="t('health-connect', 'Feeling')"
			:order="2"
		>
			<template #icon>
				<span class="icon-category-monitoring"></span>
			</template>
			<FeelingSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleMeasurement"
			id="measurement"
			:name="t('health-connect', 'Measurement')"
			:order="3"
		>
			<template #icon>
				<span class="icon-home"></span>
			</template>
			<MeasurementSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleSleep"
			id="sleep"
			:name="t('health-connect', 'Sleep')"
			:order="4"
		>
			<template #icon>
				<span class="icon-download"></span>
			</template>
			<SleepSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleSmoking"
			id="smoking"
			:name="t('health-connect', 'Smoking')"
			:order="5"
		>
			<template #icon>
				<span class="icon-address"></span>
			</template>
			<SmokingSidebar />
		</NcAppSidebarTab>
		<NcAppSidebarTab
			v-if="person.enabledModuleActivities"
			id="activities"
			:name="t('health-connect', 'Activities')"
			:order="6"
		>
			<template #icon>
				<span class="icon-upload"></span>
			</template>
			<ActivitiesSidebar />
		</NcAppSidebarTab>
	</NcAppSidebar>
</template>

<script>
import { NcAppSidebar, NcAppSidebarTab } from '@nextcloud/vue'
import MeasurementSidebar from './modules/measurement/MeasurementSidebar.vue'
import WeightSidebar from './modules/weight/WeightSidebar.vue'
import SleepSidebar from './modules/sleep/SleepSidebar.vue'
import PersonsSidebar from './modules/persons/PersonsSidebar.vue'
import SmokingSidebar from './modules/smoking/SmokingSidebar.vue'
import ActivitiesSidebar from './modules/activities/ActivitiesSidebar.vue'
import SharingSidebar from './modules/persons/SharingSidebar.vue'
import FeelingSidebar from './modules/feeling/FeelingSidebar.vue'
import { useHealthStore } from './store/index.js'
import { storeToRefs } from 'pinia'
import moment from '@nextcloud/moment'

export default {
	components: {
		MeasurementSidebar,
		SharingSidebar,
		ActivitiesSidebar,
		SleepSidebar,
		NcAppSidebarTab,
		SmokingSidebar,
		NcAppSidebar,
		WeightSidebar,
		PersonsSidebar,
		FeelingSidebar,
	},
	props: {
		loading: {
			type: Boolean,
			default: false,
		},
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
	methods: {
		formatMyDate(v) {
			return moment(v).format('DD.MM.YYYY')
		},
	},
}
</script>
