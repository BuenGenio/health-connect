module.exports = {
	extends: [
		'@nextcloud/eslint-config/vue3',
		'prettier', // Must be last to override conflicting rules
	],
	rules: {
		// no ending html tag on a new line (was warn in "vue/strongly-recommended")
		'vue/html-closing-bracket-newline': ['error', { multiline: 'always' }],
		// do not require JSDoc comments
		'jsdoc/require-jsdoc': 'off',
	},
	overrides: [
		{
			files: ['**/*.vue'],
			rules: {
				// Allow first attribute on same line as tag
				'vue/first-attribute-linebreak': 'off',
			},
		},
	],
}
