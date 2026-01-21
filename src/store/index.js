/*
 * @copyright Copyright (c) 2020 Florian Steffens
 *
 * @author Florian Steffens <flost-online@mailbox.org>
 * @author Marcus Nitzschke <mail@kendix.org>
 *
 * @license GNU AGPL version 3 or any later version
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 *
 */

import { defineStore } from 'pinia'
import { WeightApi } from './WeightApi.js'
import { PersonApi } from './PersonApi.js'
import { MeasurementApi } from './MeasurementApi.js'
import { FeelingApi } from './FeelingApi.js'
import { SleepApi } from './SleepApi.js'
import { SmokingApi } from './SmokingApi.js'
import { ActivitiesApi } from './ActivitiesApi.js'
import { MedicationApi } from './MedicationApi.js'
import { showSuccess } from '@nextcloud/dialogs'

const weightApiClient = new WeightApi()
const personApiClient = new PersonApi()
const measurementApiClient = new MeasurementApi()
const feelingApiClient = new FeelingApi()
const sleepApiClient = new SleepApi()
const smokingApiClient = new SmokingApi()
const activitiesApiClient = new ActivitiesApi()
const medicationApiClient = new MedicationApi()

export const useHealthStore = defineStore('health', {
	state: () => ({
		initialLoading: true,
		loading: false,
		app: 'health-connect',
		activePersonId: null,
		activeModule: 'person',
		showSidebar: false,
		persons: null,
		rWeightDatasets: [],
		measurementDatasets: [],
		feelingDatasets: [],
		sleepDatasets: [],
		smokingDatasets: [],
		activitiesDatasets: [],
		medicationDatasets: [],
		medicationPlanDatasets: [],
		selectedMedicationPlan: null,
		sharees: [],
	}),

	getters: {
		person: (state) => (state.persons && state.persons[state.activePersonId]) ? state.persons[state.activePersonId] : null,
		personsLength: (state) => state.persons ? state.persons.length : 0,
		canEdit: (state) => {
			return state.activePersonId !== null && state.persons[state.activePersonId] ? state.persons[state.activePersonId].permissions.PERMISSION_EDIT : false
		},
		canManage: (state) => {
			return state.activePersonId !== null && state.persons[state.activePersonId] ? state.persons[state.activePersonId].permissions.PERMISSION_MANAGE : false
		},
	},

	actions: {
		// Persons
		async loadPersons() {
			this.initialLoading = true
			const persons = await personApiClient.load()
			if (persons && persons.length > 0) {
				this.persons = persons.slice()
			}
			this.initialLoading = false
		},

		async loadSharees(query) {
			if (typeof query === 'undefined') {
				return
			}
			const params = new URLSearchParams()
			params.append('search', query)
			params.append('format', 'json')
			params.append('perPage', 20)
			params.append('itemType', [0, 1])
			params.append('lookup', false)

			const response = await personApiClient.searchSharees(params)
			this.sharees = response.data.ocs.data.exact.users
			this.sharees.push(...response.data.ocs.data.exact.groups)
			this.sharees.push(...response.data.ocs.data.users)
			this.sharees.push(...response.data.ocs.data.groups)
		},

		async addAclToCurrentPerson(newAcl) {
			newAcl.personId = this.persons[this.activePersonId].id
			const result = await personApiClient.addAcl(newAcl)
			this.persons[this.activePersonId].acl.push(result)
		},

		async updateAclFromCurrentPerson(acl) {
			acl.personId = this.persons[this.activePersonId].id
			const result = await personApiClient.updateAcl(acl)
			const currentPerson = this.persons[this.activePersonId]
			const aclIndex = currentPerson.acl.findIndex((entry) => acl.id === entry.id)
			if (aclIndex !== -1) {
				this.persons[this.activePersonId].acl[aclIndex] = result
			}
		},

		async deleteAclFromCurrentPerson(acl) {
			acl.personId = this.persons[this.activePersonId].id
			await personApiClient.deleteAcl(acl)
			const currentPerson = this.persons[this.activePersonId]
			const removeIndex = currentPerson.acl.findIndex((entry) => acl.id === entry.id)
			if (removeIndex > -1) {
				this.persons[this.activePersonId].acl.splice(removeIndex, 1)
			}
		},

		setActivePerson(id) {
			this.activePersonId = id
			this.loadModuleContentForPerson()
		},

		setActiveModule(module) {
			this.activeModule = module
			this.loadModuleContentForPerson()
		},

		async loadModuleContentForPerson() {
			this.loading = true
			this.rWeightDatasets = []
			this.feelingDatasets = []
			this.sleepDatasets = []
			this.measurementDatasets = []
			this.smokingDatasets = []
			this.activitiesDatasets = []
			this.medicationDatasets = []

			const person = this.person
			if (!person) {
				this.loading = false
				return
			}

			if (this.activeModule === 'weight') {
				await this.weightDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'measurement') {
				await this.measurementDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'feeling') {
				await this.feelingDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'sleep') {
				await this.sleepDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'smoking') {
				await this.smokingDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'activities') {
				await this.activitiesDatasetsLoadByPerson(person.id)
			} else if (this.activeModule === 'medicine') {
				await this.medicationPlanDatasetsLoadByPerson(person.id)
			}
			this.loading = false
		},

		async setValue(data) {
			const id = 'id' in data ? data.id : this.person.id
			const o = await personApiClient.updateValue(id, data.key, data.value)
			const existingIndex = this.persons.findIndex(set => set.id === o.id)
			if (existingIndex !== -1) {
				this.persons.splice(existingIndex, 1)
				this.persons.push(o)
			}
			showSuccess(t('health-connect', 'Value successfully saved', {}))
		},

		async addPerson(name) {
			const p = await personApiClient.addPerson(name)
			this.persons.push(p)
		},

		async deletePerson(person) {
			const existingIndex = this.persons.findIndex(set => set.id === person.id)
			await personApiClient.deletePerson(person.id)
			if (existingIndex !== -1) {
				this.persons.splice(existingIndex, 1)
				if (this.persons.length > 0) {
					this.setActivePerson(0)
				} else {
					this.activePersonId = null
				}
			}
		},

		// Weight module
		async weightDatasetsLoadByPerson(personId) {
			const datasets = await weightApiClient.findDatasetsByPerson(personId)
			this.rWeightDatasets = datasets
		},

		async rWeightDatasetsAppend(set) {
			const o = await weightApiClient.addSet(this.person.id, set)
			this.rWeightDatasets.push(o)
		},

		async rWeightDatasetsUpdate(set) {
			const o = await weightApiClient.updateSet(set)
			const existingIndex = this.rWeightDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.rWeightDatasets.splice(existingIndex, 1)
				this.rWeightDatasets.push(o)
			}
		},

		async rWeightDatasetsDelete(set) {
			const o = await weightApiClient.deleteSet(set)
			const existingIndex = this.rWeightDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.rWeightDatasets.splice(existingIndex, 1)
			}
		},

		// Measurement module
		async measurementDatasetsLoadByPerson(personId) {
			const datasets = await measurementApiClient.findDatasetsByPerson(personId)
			this.measurementDatasets = datasets
		},

		async measurementDatasetsAppend(set) {
			const o = await measurementApiClient.addSet(this.person.id, set)
			this.measurementDatasets.push(o)
		},

		async measurementDatasetsUpdate(set) {
			const o = await measurementApiClient.updateSet(set)
			const existingIndex = this.measurementDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.measurementDatasets.splice(existingIndex, 1)
				this.measurementDatasets.push(o)
			}
		},

		async measurementDatasetsDelete(set) {
			const o = await measurementApiClient.deleteSet(set)
			const existingIndex = this.measurementDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.measurementDatasets.splice(existingIndex, 1)
			}
		},

		// Feeling module
		async feelingDatasetsLoadByPerson(personId) {
			const datasets = await feelingApiClient.findDatasetsByPerson(personId)
			this.feelingDatasets = datasets
		},

		async feelingDatasetsAppend(set) {
			const o = await feelingApiClient.addSet(this.person.id, set)
			this.feelingDatasets.push(o)
		},

		async feelingDatasetsUpdate(set) {
			const o = await feelingApiClient.updateSet(set)
			const existingIndex = this.feelingDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.feelingDatasets.splice(existingIndex, 1)
				this.feelingDatasets.push(o)
			}
		},

		async feelingDatasetsDelete(set) {
			const o = await feelingApiClient.deleteSet(set)
			const existingIndex = this.feelingDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.feelingDatasets.splice(existingIndex, 1)
			}
		},

		// Sleep module
		async sleepDatasetsLoadByPerson(personId) {
			const datasets = await sleepApiClient.findDatasetsByPerson(personId)
			this.sleepDatasets = datasets
		},

		async sleepDatasetsAppend(set) {
			const o = await sleepApiClient.addSet(this.person.id, set)
			this.sleepDatasets.push(o)
		},

		async sleepDatasetsUpdate(set) {
			const o = await sleepApiClient.updateSet(set)
			const existingIndex = this.sleepDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.sleepDatasets.splice(existingIndex, 1)
				this.sleepDatasets.push(o)
			}
		},

		async sleepDatasetsDelete(set) {
			const o = await sleepApiClient.deleteSet(set)
			const existingIndex = this.sleepDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.sleepDatasets.splice(existingIndex, 1)
			}
		},

		// Smoking module
		async smokingDatasetsLoadByPerson(personId) {
			const datasets = await smokingApiClient.findDatasetsByPerson(personId)
			this.smokingDatasets = datasets
		},

		async smokingDatasetsAppend(set) {
			const o = await smokingApiClient.addSet(this.person.id, set)
			this.smokingDatasets.push(o)
		},

		async smokingDatasetsUpdate(set) {
			const o = await smokingApiClient.updateSet(set)
			const existingIndex = this.smokingDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.smokingDatasets.splice(existingIndex, 1)
				this.smokingDatasets.push(o)
			}
		},

		async smokingDatasetsDelete(set) {
			const o = await smokingApiClient.deleteSet(set)
			const existingIndex = this.smokingDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.smokingDatasets.splice(existingIndex, 1)
			}
		},

		// Activities module
		async activitiesDatasetsLoadByPerson(personId) {
			const datasets = await activitiesApiClient.findDatasetsByPerson(personId)
			this.activitiesDatasets = datasets
		},

		async activitiesDatasetsAppend(set) {
			const o = await activitiesApiClient.addSet(this.person.id, set)
			this.activitiesDatasets.push(o)
		},

		async activitiesDatasetsUpdate(set) {
			const o = await activitiesApiClient.updateSet(set)
			const existingIndex = this.activitiesDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.activitiesDatasets.splice(existingIndex, 1)
				this.activitiesDatasets.push(o)
			}
		},

		async activitiesDatasetsDelete(set) {
			const o = await activitiesApiClient.deleteSet(set)
			const existingIndex = this.activitiesDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.activitiesDatasets.splice(existingIndex, 1)
			}
		},

		// Medication module
		async medicationDatasetsAppend(set) {
			const o = await medicationApiClient.addMedication(this.selectedMedicationPlan, set)
			this.medicationDatasets.push(o)
		},

		async medicationDatasetsUpdate(set) {
			const o = await medicationApiClient.updateMedication(set)
			const existingIndex = this.medicationDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.medicationDatasets.splice(existingIndex, 1)
				this.medicationDatasets.push(o)
			}
		},

		async medicationDatasetsDelete(set) {
			const o = await medicationApiClient.deleteMedication(set)
			const existingIndex = this.medicationDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.medicationDatasets.splice(existingIndex, 1)
			}
		},

		// Medication Plan module
		async medicationPlanDatasetsLoadByPerson(personId) {
			const datasets = await medicationApiClient.findMedicationPlansByPerson(personId)
			this.medicationPlanDatasets = datasets
		},

		async medicationPlanDatasetsAppend(set) {
			const o = await medicationApiClient.addMedicationPlan(this.person.id, set)
			this.medicationPlanDatasets.push(o)
			this.selectedMedicationPlan = o.id
		},

		async medicationPlanDatasetsUpdate(set) {
			const o = await medicationApiClient.updateMedicationPlan(set)
			const existingIndex = this.medicationPlanDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.medicationPlanDatasets.splice(existingIndex, 1)
				this.medicationPlanDatasets.push(o)
			}
		},

		async medicationPlanDatasetsDelete(set) {
			const o = await medicationApiClient.deleteMedicationPlan(set)
			const existingIndex = this.medicationPlanDatasets.findIndex(d => d.id === o.id)
			if (existingIndex !== -1) {
				this.medicationPlanDatasets.splice(existingIndex, 1)
			}
		},

		async medicationPlanSelected(plan) {
			this.selectedMedicationPlan = plan.id
			const o = await medicationApiClient.findMedicationByPlan(plan.id)
			this.medicationDatasets = o
		},
	},
})
