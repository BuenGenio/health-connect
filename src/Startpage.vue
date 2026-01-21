<template>
	<div>
		<NcEmptyContent :title="t('health-connect', 'Health')"
			:description="t('health-connect', 'Track your health privately.')"
		>
			<template #icon>
				<IconHealth />
			</template>
		</NcEmptyContent>
	</div>
</template>

<script>
import { NcEmptyContent } from '@nextcloud/vue'
import IconHealth from 'vue-material-design-icons/HeartPulse.vue'

export default {
	components: {
		NcEmptyContent,
		IconHealth,
	},
}
</script>
