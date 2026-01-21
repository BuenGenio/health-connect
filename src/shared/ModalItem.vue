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
	- header definition: objects in array
	- columnId REQUIRED
	- name -> Name that is displayed REQUIRED
	- type -> number, text, longtext, date, datetime, select, multiselect REQUIRED
	- default -> function that returns default value
	- show -> is the field hidden
	- section -> {id, name} -> every new sections displays a header with the name
	- hint -> give some description or additional information
	-
	- if type = number
	- max
	- min
	-
	- if type select/multiselect
	- options -> {id, label} -> label should be translated
	-
	-->

<template>
	<div>
		<NcButton
			:type="icon === null ? 'primary' : 'tertiary'"
			@click="showModal = true"
		>
			<template v-if="icon" #default-icon>
				<span :class="icon"></span>
			</template>
			<template v-if="icon === 'icon-add'">
				{{ t('health-connect', 'Add', {}) }}
			</template>
			<template v-else-if="icon === 'icon-rename'">
				{{ t('health-connect', 'Edit', {}) }}
			</template>
			<template v-else-if="icon === null">
				{{ t('health-connect', 'Add new {eName}', {eName: entityName}) }}
			</template>
		</NcButton>
		<NcModal 
			:show="showModal"
			:name="inputMode === 'add' ? t('health-connect', 'Add new {entityName}', { entityName: entityName }) : t('health-connect', 'Edit {entityName}', { entityName: entityName })" 
			@update:show="showModal = $event"
			@close="closeModal"
			size="normal"
			container="body"
		>
			<div class="modal__content">
				<div class="scrollable">
					<div
						v-for="(h, index) in header"
						:key="index"
						:class="{ hide: h.inputMode ? h.inputMode !== inputMode : !h.show, field: true }"
					>
						<h2 v-if="isNewSection(index)">
							{{ h.section.name }}
						</h2>
						<h3>{{ 'prefix' in h ? h.prefix : '' }}{{ h.name }}{{ 'suffix' in h ? ' [' + h.suffix + ']' : '' }}</h3>
						<div v-if="'hint' in h" class="hint">
							{{ h.hint }}
						</div>
						<div v-if="h.type === 'date'">
							<NcTextField
								v-model="values[h.columnId]"
								type="date"
								class="widthfitcontent"
							/>
						</div>
						<div v-else-if="h.type === 'datetime'">
							<NcTextField
								v-model="values[h.columnId]"
								type="datetime-local"
								class="widthfitcontent"
							/>
						</div>
						<div v-else-if="h.type === 'select'" class="wrapper">
							<NcSelect
								v-model="values[h.columnId]"
								:options="h.options"
							/>
						</div>
						<div v-else-if="h.type === 'multiselect'" class="wrapper">
							<NcSelect
								v-model="values[h.columnId]"
								:options="h.options"
								:multiple="true"
								:keep-open="true"
							/>
						</div>
						<div v-else-if="h.type === 'longtext'">
							<NcTextField
								v-model="values[h.columnId]"
								:placeholder="(h.placeholder !== undefined) ? h.placeholder : ''"
								type="textarea"
								:rows="4"
							/>
						</div>
						<div v-else-if="h.type === 'boolean'">
							<NcCheckboxRadioSwitch
								:id="h.columnId"
								v-model="values[h.columnId]"
								type="switch"
							>
								{{
									values[h.columnId] && values[h.columnId] === true ? h.textTrue ? h.textTrue : t('health-connect', 'On') : h.textFalse ? h.textFalse : t('health-connect', 'Off')
								}}
							</NcCheckboxRadioSwitch>
						</div>
						<div v-else-if="h.type === 'number'">
							<NcTextField
								v-model="values[h.columnId]"
								type="number"
								:min="'min' in h ? h.min : undefined"
								:max="'max' in h ? h.max : undefined"
								class="widthfitcontent"
							/>
						</div>
						<div v-else-if="h.type === 'text'">
							<NcTextField
								v-model="values[h.columnId]"
								type="text"
								class="widthfitcontent"
							/>
						</div>
						<div v-else-if="h.type === 'calculate'">
							{{ t('health-connect', 'Will be calculated', {}) }}
						</div>
					</div>
				</div>
				<div class="modal__actions">
					<NcButton
						type="primary"
						@click="sendData"
					>
						{{ t('health-connect', 'Send {eName}', {eName: entityName}) }}
					</NcButton>
					<NcButton
						type="secondary"
						@click="closeModal"
					>
						{{ t('health-connect', 'Cancel', {}) }}
					</NcButton>
				</div>
			</div>
		</NcModal>
	</div>
</template>

<script>
import { NcModal, NcSelect, NcTextField, NcButton, NcCheckboxRadioSwitch } from '@nextcloud/vue'
import moment from '@nextcloud/moment'

export default {
	name: 'ModalItem',
	components: {
		NcModal,
		NcSelect,
		NcTextField,
		NcButton,
		NcCheckboxRadioSwitch,
	},
	props: {
		header: {
			type: Array,
			default: null,
		},
		entityName: {
			type: String,
			default: t('health-connect', 'Item', {}),
		},
		itemData: {
			type: Object,
			default() { return {} },
		},
		icon: {
			type: String,
			default: null,
		},
		id: {
			type: Number,
			default: null,
		},
		inputMode: {
			type: String,
			default: 'add', // add or edit
		},
	},
	data() {
		return {
			values: {},
			showModal: false,
		}
	},
	computed: {
		buttonText() {
			if (this.icon === 'icon-add') {
				return t('health-connect', 'Add', {})
			} else if (this.icon === 'icon-rename') {
				return t('health-connect', 'Edit', {})
			} else if (this.icon === null) {
				return t('health-connect', 'Add new {eName}', { eName: this.entityName })
			}
			return ''
		},
	},
	watch: {
		itemData(newItemData) {
			// console.debug('newItemData', newItemData)
			this.resetValues()
		},
	},
	mounted() {
		this.resetValues()
	},
	methods: {
		sendData() {
			// console.debug('modal transform values', this.values)
			const transformedValues = { ...this.values }
			for (const [key] of Object.entries(transformedValues)) {
				// Handle select (single selection) - extract id from object
				if (transformedValues[key] && typeof transformedValues[key] === 'object' && !Array.isArray(transformedValues[key]) && Number.isInteger(transformedValues[key].id)) {
					transformedValues[key] = transformedValues[key].id
				} else if (Array.isArray(transformedValues[key])) {
					// Handle multiselect - check if array contains objects with id
					if (transformedValues[key].length > 0 && typeof transformedValues[key][0] === 'object' && Number.isInteger(transformedValues[key][0].id)) {
						// Extract ids from objects
						transformedValues[key] = transformedValues[key].map(item => item.id)
					}
					// For multiselect, stringify the array
					transformedValues[key] = JSON.stringify(transformedValues[key])
				}
			}
			// console.debug('modal send values', transformedValues)

			// eslint-disable-next-line vue/custom-event-name-casing
			this.$emit('addItem', transformedValues)
			this.resetValues()
			this.showModal = false
		},
		isNewSection(index) {
			// try to get header data
			if (!this.header[index]) {
				return false
			}

			// if there is a section definition, else false
			if (this.header[index].section) {
				// get last section definition or false
				let lastSection = false
				let i = 1
				while (this.header[(index - i)]) {
					if (this.header[(index - i)].show) {
						if (this.header[(index - i)].section) {
							lastSection = this.header[(index - i)].section
						}
						break
					}
					i++
				}

				if (lastSection && (lastSection.id !== this.header[index].section.id)) {
					return true
				}
			}

			return false
		},
		closeModal() {
			this.resetValues()
			this.showModal = false
		},
		resetValues() {
			// console.debug('reset values in modal')
			this.values = Object.assign({}, this.itemData)
			this.header.forEach(h => {
				if ('default' in h && h.default instanceof Function && !(h.columnId in this.values)) {
					this.values[h.columnId] = h.default()
				}
				// Ensure all values are initialized (not null/undefined) for form fields
				if (!(h.columnId in this.values) || this.values[h.columnId] === null || this.values[h.columnId] === undefined) {
					if (h.type === 'number') {
						this.values[h.columnId] = ''
					} else if (h.type === 'text' || h.type === 'longtext') {
						this.values[h.columnId] = ''
					} else if (h.type === 'date' || h.type === 'datetime') {
						this.values[h.columnId] = ''
					} else if (h.type === 'boolean') {
						this.values[h.columnId] = false
					} else if (h.type === 'select' || h.type === 'multiselect') {
						this.values[h.columnId] = h.type === 'multiselect' ? [] : null
					}
				}
				if (h.columnId === 'date' && this.values[h.columnId]) {
					// this.values[h.columnId] = new Date(this.values[h.columnId]).toISOString().slice(0, 10)
					this.values[h.columnId] = moment(this.values[h.columnId]).format('YYYY-MM-DD')
				}
				if ((h.columnId === 'datetime' || h.columnId === 'asleep' || h.columnId === 'wakeup') && this.values[h.columnId]) {
					this.values[h.columnId] = moment(this.values[h.columnId]).format('YYYY-MM-DDTHH:mm')
				}
				if (h.type === 'select' && h.options && this.values[h.columnId] !== null && this.values[h.columnId] !== undefined) {
					// Convert ID to option object for NcSelect
					const option = h.options.find(opt => opt.id === this.values[h.columnId])
					if (option) {
						this.values[h.columnId] = option
					}
				}
				if (h.type === 'multiselect') {
					if (typeof this.values[h.columnId] === 'string') {
						const ids = JSON.parse(this.values[h.columnId])
						// Convert array of IDs to array of option objects for NcSelect
						if (Array.isArray(ids) && h.options) {
							this.values[h.columnId] = ids.map(id => h.options.find(opt => opt.id === id)).filter(opt => opt !== undefined)
						} else {
							this.values[h.columnId] = ids
						}
					} else if (Array.isArray(this.values[h.columnId]) && h.options && this.values[h.columnId].length > 0 && typeof this.values[h.columnId][0] === 'number') {
						// Convert array of IDs to array of option objects
						this.values[h.columnId] = this.values[h.columnId].map(id => h.options.find(opt => opt.id === id)).filter(opt => opt !== undefined)
					}
				}
			})
		},
	},
}
</script>
<style lang="scss" scoped>
	.modal__content {
		width: 100%;
		max-width: 600px;
		margin: 0 auto;
		padding: 20px;
		font-weight: normal;
	}

	.modal__content .line {
		clear: both;
	}

	.modal__content .row {
		float: right;
		width: 100%;
	}

	.modal__content .scrollable {
		overflow-y: auto;
		max-height: 60vh;
		margin-bottom: 20px;
		padding-right: 8px;
	}

	.modal__content h1 {
		font-size: 1.5em;
		font-weight: 600;
		padding-bottom: 12px;
		margin-bottom: 16px;
		border-bottom: 1px solid var(--color-border);
	}

	.modal__content h2 {
		border-bottom: 1px solid var(--color-border);
		margin-top: 24px;
		margin-bottom: 16px;
		padding-bottom: 8px;
		font-weight: 600;
	}

	.modal__content h3 {
		margin-bottom: 8px;
		margin-top: 16px;
		font-weight: 500;
	}

	.modal__content .hint {
		margin-bottom: 10px;
		margin-top: 4px;
		color: var(--color-text-lighter);
		font-size: 0.9em;
	}

	.modal__content .field {
		margin-bottom: 16px;
	}

	.modal__content :deep(.widthfitcontent) {
		width: 100%;
		max-width: 400px;
	}

	.wrapper {
		margin-left: 3px;
		margin-top: 10px;
	}

	.modal__content .boolean {
		padding: 16px;
	}

	.modal__content .hide {
		display: none;
	}

	.modal__actions {
		display: flex;
		gap: 12px;
		justify-content: flex-end;
		margin-top: 24px;
		padding-top: 16px;
		border-top: 1px solid var(--color-border);
	}

	@media screen and (max-width:700px) {
		.modal__content {
			width: 100%;
			max-width: 90vw;
		}
	}
</style>
