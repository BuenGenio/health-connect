import { createAppConfig } from '@nextcloud/vite-config'

// Note: Vite may warn about outDir being the same as root directory.
// This is expected for Nextcloud apps because:
// 1. @nextcloud/vite-config sets outDir to '.' (root) by default
// 2. Output files go to js/ and css/ subdirectories (not directly to root)
// 3. Source files are in src/ subdirectory (separate from output)
// 4. emptyOutDir: false prevents Vite from clearing the root directory
// This warning can be safely ignored for Nextcloud apps.

const config = createAppConfig({
	main: 'src/main.js',
}, {
	appName: 'health-connect',
	// Disable CSS code splitting to avoid CSSEntryPoints plugin issues
	build: {
		cssCodeSplit: false,
		// Prevent Vite from clearing the root directory (contains source files)
		emptyOutDir: false,
	},
})

// Workaround: Fix assetFileNames to handle undefined names array
// The CSSEntryPoints plugin calls assetFileNames with info that may not have a 'names' property
// The appConfig.js function at line 141 tries to destructure assetInfo.names which can be undefined

// Note: The outDir warning is expected for Nextcloud apps
// @nextcloud/vite-config sets outDir to '.' (root) because Nextcloud apps
// output to js/ and css/ subdirectories, not directly to root
// This is safe because: 1) emptyOutDir is false, 2) output goes to subdirectories, 3) src/ is separate

if (config.build?.rollupOptions?.output) {
	const outputs = Array.isArray(config.build.rollupOptions.output)
		? config.build.rollupOptions.output
		: [config.build.rollupOptions.output]
	
	outputs.forEach(output => {
		if (output && typeof output.assetFileNames === 'function') {
			const originalAssetFileNames = output.assetFileNames
			output.assetFileNames = (assetInfo) => {
				// Create a safe copy of assetInfo with names array
				const safeAssetInfo = { ...assetInfo }
				
				// Ensure names array exists - this is what the appConfig.js function expects
				if (!safeAssetInfo.names) {
					// Try to get name from various possible properties
					const name = safeAssetInfo.name || 
					             (safeAssetInfo.facadeModuleId && require('path').basename(safeAssetInfo.facadeModuleId)) ||
					             '[name]'
					safeAssetInfo.names = [name]
				}
				
				try {
					return originalAssetFileNames(safeAssetInfo)
				} catch (error) {
					// If it still fails, provide a safe fallback
					const ext = safeAssetInfo.names?.[0]?.split('.').pop() || 'css'
					if (ext === 'css') {
						return 'css/[name]-[hash].css'
					}
					return 'assets/[name].[hash][extname]'
				}
			}
		}
	})
}

export default config
